import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { check, exact, integer } from "../store-one/22-data-model/domain.mjs";
import { allow } from "../store-one/24-permissions/access.mjs";
import { publication } from "../store-one/26-inventory/stock.mjs";
import Store from "../store-one/20-runtime/adapters/store-one-adapter.mjs";
import {
  jsonPin,
  catalogPin,
} from "../store-one/20-runtime/lib/catalog-pin.mjs";
import { release as engine } from "../store-one/36-api/server.mjs";
const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const profile = JSON.parse(
  read("../store-one/20-runtime/contracts/select-profile.json"),
);
const seed = JSON.parse(read("catalog.json")).items[0];
const release =
  "pro-" +
  createHash("sha256")
    .update(engine)
    .update(
      ["desk.mjs", "yard.json", "catalog.json", "stock.json"]
        .map(read)
        .join("\n"),
    )
    .digest("hex")
    .slice(0, 24);
const pages = new Map([
  ["/", ["desk.html", "text/html"]],
  ["/yard.css", ["../store-one/37-yard/app.css", "text/css"]],
  ["/desk.css", ["desk.css", "text/css"]],
  ...["desk.js", "deck.mjs"].map((f) => ["/" + f, [f, "text/javascript"]]),
  ...[
    "DECK-CASE",
    "STB-CELL-OPT-IN",
    "PROFESSIONAL-YARD",
    "STORE-AGENT-DOCTRINE",
  ].map((id) => ["/" + id + ".md", [id + ".md", "text/plain"]]),
]);
const proposals = [
  ["A · Delivery", "Curbside only", "Carrier", 9500],
  ["B · Preparation", "Ease one edge, no coating", "Shop", 200],
  ["C · Panels", "Seal one edge, no void repair", "Shop", 350],
  ["D · Hardware", "One counted kit, no installation", "Counter", 400],
  ["E · Identification", "Sequence marks, no permanent stamp", "Shop", 100],
  ["F · Protection", "Wrap one bundle, no finish", "Shop", 750],
  ["G · Inspection", "One sample report, no certification", "Inspector", 1500],
  ["H · Assembly", "One dry fit, no glue", "Trade", 8500],
  ["I · Closeout", "One correction record, excludes credits", "Counter", 0],
].map(([area, scope, owner, cents]) => ({
  area,
  scope,
  owner,
  cents,
  selected: false,
}));
const providers = [
  ["East branch", "Matching 2×10×16 transfer"],
  ["Stair shop", "Stringer review"],
  ["Carrier", "One curbside load"],
  ["Trade", "Field fit"],
].map(([name, scope]) => ({
  name,
  scope,
  permitted: false,
  available: false,
  quoteCents: null,
}));

function adapter(s) {
  const a = new Store({
    dataDir: fileURLToPath(new URL(".", import.meta.url)),
  });
  a.catalog.items[0].unitPriceUsd = s.parent.cents / 100;
  a.catalog.rows = s.rows.map(({ storeSku, sellingPrice, species, grade }) => ({
    storeSku,
    sellingPrice,
    species,
    grade,
  }));
  a.catalog.terms = s.terms;
  a.catalogHash = catalogPin(a.catalog);
  a.stockDoc.stock[profile.sku].onHand = s.parent.onHand;
  a.stockDoc.catalogClock = s.parent.countAt;
  a.stockDoc.rows = s.rows.map(({ storeSku, onHand, allocated, countAt }) => ({
    storeSku,
    onHand,
    allocated,
    countAt,
  }));
  a.stockHash = jsonPin(a.stockDoc);
  for (const [op, enabled] of Object.entries(s.operations))
    if (!enabled) a.envelope.operations[op].registered = false;
  a.envelopeHash = jsonPin(a.envelope);
  if (s.profileEnabled) a.registerLongitudinalProfile(profile);
  return a;
}
function validateTable(rows, templates) {
  check(
    Array.isArray(rows) && rows.length === templates.length,
    "INVALID_ROWS",
  );
  rows.forEach((r, i) => {
    const t = templates[i];
    exact(r, Object.keys(t));
    for (const [k, v] of Object.entries(t)) {
      if (k === "area" || k === "name") check(r[k] === v, "IDENTITY");
      else if (k === "cents" || k === "quoteCents")
        check(
          integer(r[k]) || (k === "quoteCents" && r[k] === null),
          "INVALID_CENTS",
        );
      else if (typeof v === "boolean")
        check(typeof r[k] === "boolean", "INVALID_FLAG");
      else
        check(
          typeof r[k] === "string" && r[k].trim() && r[k].length <= 180,
          "INVALID_TEXT",
        );
    }
  });
}
function edit(s, b) {
  exact(b, [
    "basis",
    "operations",
    "stock",
    "terms",
    "profileEnabled",
    "parent",
    "minutes",
    "queue",
    "minimumCents",
    "leadDays",
    "priority",
    "exceptions",
    "proposals",
    "providers",
    "participationLevel",
  ]);
  check(b.basis === jsonPin(s), "STALE_DESK", 409);
  check(Object.keys(b).length > 1, "EMPTY_UPDATE");
  const change = {};
  for (const key of ["terms", "stock", "participationLevel"])
    if (key in b) change[key] = b[key];
  if ("participationLevel" in b)
    check(
      ["FULL_CELL", "QUOTE_ONLY", "OFF"].includes(b.participationLevel),
      "INVALID_LEVEL",
    );
  if ("stock" in b)
    check(
      typeof b.stock === "string" &&
        b.stock
          .trim()
          .split(/\r?\n/)
          .slice(1)
          .every((row) => row.split(",").length === 3),
      "CSV_FIELDS",
    );
  if (Object.keys(change).length) publication(s, change);
  else s.version++;
  if ("operations" in b) {
    exact(b.operations, Object.keys(s.operations));
    for (const op of Object.keys(s.operations)) {
      check(typeof b.operations[op] === "boolean", "INVALID_OPERATION");
      s.operations[op] = b.operations[op];
    }
  }
  if ("profileEnabled" in b) {
    check(typeof b.profileEnabled === "boolean", "INVALID_REGISTRATION");
    const a = adapter(s);
    if (b.profileEnabled) a.registerLongitudinalProfile(profile);
    else a.disableLongitudinalProfile();
    s.profileEnabled = b.profileEnabled;
  }
  if ("parent" in b) {
    exact(b.parent, ["cents", "onHand"]);
    check(
      integer(b.parent.cents) && b.parent.cents > 0 && integer(b.parent.onHand),
      "BAD_PARENT",
    );
    s.parent = { ...b.parent, countAt: Date.now() };
  }
  if ("minutes" in b || "queue" in b) {
    check(integer(b.minutes, 1440) && integer(b.queue, b.minutes), "BAD_SHIFT");
    const committed = (s.minutes - s.queue) * 60 - s.seconds;
    check((b.minutes - b.queue) * 60 >= committed, "COMMITTED_TIME");
    s.minutes = b.minutes;
    s.queue = b.queue;
    s.seconds = (s.minutes - s.queue) * 60 - committed;
  }
  for (const k of ["minimumCents", "leadDays"])
    if (k in b) {
      check(integer(b[k], k === "leadDays" ? 365 : 1e7), "INVALID_LIMIT");
      s[k] = b[k];
    }
  for (const k of ["priority", "exceptions"])
    if (k in b) {
      check(
        typeof b[k] === "string" && b[k].trim() && b[k].length <= 180,
        "INVALID_POLICY",
      );
      s[k] = b[k];
    }
  for (const [k, t] of Object.entries({ providers, proposals }))
    if (k in b) {
      validateTable(b[k], t);
      s[k] = b[k];
    }
}
export function desk(db, c) {
  db.db
    .exec(`CREATE TABLE IF NOT EXISTS desk_log(seq INTEGER PRIMARY KEY,data TEXT);
 CREATE TABLE IF NOT EXISTS inquiries(seq INTEGER PRIMARY KEY,data TEXT);
 CREATE TABLE IF NOT EXISTS permissions(job TEXT PRIMARY KEY,reference TEXT);`);
  db.transaction(() => {
    const s = db.settings();
    if (s.parent) return;
    check(
      s.rows.every((r) => r.priceBasis === "LOCAL_SIMULATED_IMPORT") &&
        seed.sku === profile.sku,
      "INCOMPLETE_BRANCH",
    );
    Object.assign(s, {
      operations: {
        MITER_LIMITED: true,
        SPOT_ON_LOCATION: true,
        CROSSCUT: true,
      },
      profileEnabled: false,
      serviceCapacity: {},
      minutes: c.laborMinutes,
      queue: 0,
      minimumCents: 0,
      leadDays: 2,
      priority: "Protect reservations first",
      exceptions: "Hold for manager review",
      proposals,
      providers,
      parent: {
        onHand: JSON.parse(read("stock.json")).stock[profile.sku].onHand,
        cents: Math.round(seed.unitPriceUsd * 100),
        countAt: s.stockAt,
      },
    });
    db.update(s);
  });
  function record(body, reply, actor) {
    if (!actor) return;
    body.packages.forEach((pkg, i) => {
      const job = jsonPin([actor, pkg.packageId]);
      db.run(
        "INSERT INTO inquiries(data) VALUES(?)",
        JSON.stringify({ job, pkg, answer: reply.answers[i] }),
      );
    });
  }
  function view() {
    const s = db.settings(),
      groups = new Map();
    const consent = new Set(
      db.db
        .prepare("SELECT job FROM permissions")
        .all()
        .map((r) => r.job),
    );
    const inquiries = db.list("SELECT data FROM inquiries ORDER BY seq DESC");
    for (const { job, answer } of inquiries) {
      if (!consent.has(job) || !answer.refuseCode) continue;
      const reason =
        answer.notes.find((n) => n.startsWith("issue=")) || answer.refuseCode;
      if (!groups.has(reason)) groups.set(reason, new Set());
      groups.get(reason).add(job);
    }
    return {
      s,
      basis: jsonPin(s),
      profile: { ...profile, registered: s.profileEnabled },
      physicalRelease: false,
      release,
      inquiries,
      consent: [...consent],
      unmet: [...groups].map(([reason, jobs]) => ({
        reason,
        count: jobs.size,
      })),
      policies: db.list("SELECT data FROM desk_log ORDER BY seq DESC"),
      offers: db.db
        .prepare("SELECT data,receipt FROM offers ORDER BY rowid DESC")
        .all()
        .map((r) => ({
          offer: JSON.parse(r.data).offer,
          receipt: JSON.parse(r.receipt)?.receipt,
        })),
      reservations: db
        .list("SELECT data FROM jobs WHERE state='RESERVED'")
        .map(({ id, picks, labor, binding }) => ({
          id,
          picks,
          labor,
          binding,
        })),
    };
  }
  async function route(req, send, identify) {
    if (req.method === "GET" && pages.has(req.url)) {
      const [path, type] = pages.get(req.url);
      return send(200, read(path), type);
    }
    check(req.url === "/desk", "NO_ROUTE", 404);
    const role = identify(req.headers.authorization);
    allow(role, "publish");
    if (req.method === "GET") return send(200, view());
    check(
      req.method === "POST" &&
        req.headers["content-type"] === "application/json",
      "JSON_REQUIRED",
      415,
    );
    const chunks = [];
    let size = 0;
    for await (const part of req) {
      size += part.length;
      check(size <= 32768, "TOO_LARGE", 413);
      chunks.push(part);
    }
    let b;
    try {
      b = JSON.parse(Buffer.concat(chunks));
    } catch {
      check(false, "INVALID_JSON", 400);
    }
    db.transaction(() => {
      const s = db.settings();
      if (b?.job) {
        exact(b, ["job", "reference"]);
        check(
          typeof b.job === "string" &&
            db.get(
              "SELECT 1 FROM inquiries WHERE json_extract(data,'$.job')=?",
              b.job,
            ),
          "UNKNOWN_JOB",
        );
        check(
          typeof b.reference === "string" &&
            /^[A-Za-z0-9_-]{0,48}$/.test(b.reference),
          "INVALID_REFERENCE",
        );
        if (b.reference)
          db.run(
            "INSERT OR REPLACE INTO permissions VALUES(?,?)",
            b.job,
            b.reference,
          );
        else db.run("DELETE FROM permissions WHERE job=?", b.job);
      } else {
        edit(s, b);
        db.update(s);
      }
      db.run(
        "INSERT INTO desk_log(data) VALUES(?)",
        JSON.stringify({
          role,
          at: new Date().toISOString(),
          version: s.version,
          change: b,
        }),
      );
    });
    send(200, view());
  }
  return {
    adapter,
    record,
    route,
    release,
    kinds: ["wood-brace", "wood-alcove"],
  };
}

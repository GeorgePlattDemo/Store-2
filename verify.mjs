import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, appendFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { prerequisiteError, start } from "./start.mjs";
import { ledger, cases } from "./deck.mjs";
const error = prerequisiteError();
if (error) {
  console.error(error);
  process.exit(1);
}
test("one owner, two independent nodes, scoped registration and commitments", async (t) => {
  const dir = mkdtempSync(join(tmpdir(), "stb-g2-"));
  const calls = [];
  async function capture(url, init) {
    const r = await fetch(url, init);
    const decision = url.endsWith("accept"),
      payload = JSON.parse(init.body),
      reply = await r.clone().json();
    calls.push({ url, init, payload, reply });
    if (process.env.STB_CAPTURES)
      for (const row of [
        [decision ? "Acceptance" : "Disclosure", payload],
        [
          decision
            ? reply.receiptId
              ? "Receipt"
              : "DecisionRefusal"
            : "NodeReply",
          reply,
        ],
      ])
        appendFileSync(process.env.STB_CAPTURES, JSON.stringify(row) + "\n");
    return r;
  }
  const app = await start(dir, undefined, capture);
  t.after(async () => {
    await app.close();
    rmSync(dir, { recursive: true, force: true });
  });
  const [two, one] = app.stores;
  const api = async (path, body) =>
    (
      await fetch(app.user + "/v1/home-1/" + path, {
        method: "POST",
        headers: {
          origin: app.origin,
          authorization: "Bearer " + app.token,
          "content-type": "application/json",
        },
        body: JSON.stringify(body),
      })
    ).json();
  async function compare(
    index = 0,
    targetNodeIds = ["store-one", "store-two"],
  ) {
    const packageId = "home-1:" + index;
    const p = await api("fanout", {
      action: "preview",
      packageIds: [packageId],
      targetNodeIds,
    });
    assert.ok(p.token, JSON.stringify(p));
    const r = await api("fanout", {
      action: "confirm",
      token: p.token,
      packageIds: p.packageIds,
      revisions: p.revisions,
      targetNodeIds,
    });
    assert.ok(r.nodes, JSON.stringify(r));
    const n = r.nodes.find((x) => x.nodeId === "store-two");
    return {
      nodes: r.nodes,
      a: n.answers[0],
      decision: {
        packageId,
        nodeId: n.nodeId,
        offerId: n.offers?.[0]?.id,
        token: p.token,
        consent: true,
        revision: p.revisions[0].revision,
      },
    };
  }
  async function admin(body, key = two.keys.manager, status = 200) {
    const r = await fetch(two.base + "/desk", {
      method: body ? "POST" : "GET",
      headers: {
        authorization: "Bearer " + key,
        "content-type": "application/json",
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    const v = await r.json();
    assert.equal(r.status, status, JSON.stringify(v).slice(0, 300));
    return v;
  }
  const change = async (b) => admin({ ...b, basis: (await admin()).basis });
  const first = await compare();
  assert.deepEqual(calls[0].payload, calls[1].payload);
  assert.equal(calls[0].payload.packages.length, 1);
  assert.doesNotMatch(
    JSON.stringify(calls[0].payload),
    /Fictional Ridge|NC-FICTION|rooms|address/,
  );
  const prices = (r) => r.nodes.map((n) => n.answers[0].totalUsd);
  assert.deepEqual(prices(first), [14.31, 14.21]);
  assert.equal(first.nodes[1].offers[0].terms.E01, "included");
  await admin({ profileEnabled: true }, two.keys.reviewer, 403);
  await admin(null, one.keys.manager, 401);
  const post = async (body, headers = {}) =>
    fetch(two.base + "/v1/store-answer", {
      method: "POST",
      headers: { "content-type": "application/json", ...headers },
      body: JSON.stringify(body),
    });
  assert.equal(
    (await post({ ...calls[0].payload, address: "private" })).status,
    400,
  );
  const ops = (await admin()).s.operations;
  await change({ operations: { ...ops, SPOT_ON_LOCATION: false } });
  const held = await compare(0, ["store-two"]);
  assert.equal(held.nodes.length, 1);
  assert.equal(held.a.refuseCode, "OPERATION_NOT_REGISTERED");
  await change({ operations: ops });
  const before = await compare(1);
  assert.equal(before.a.refuseCode, "OPERATION_NOT_REGISTERED");
  const wire = calls.at(-1).payload;
  const ask = async (w) =>
    (await (await post(w, { "x-select-profile": "1" })).json()).answers[0];
  assert.equal((await ask(wire)).refuseCode, "OPERATION_NOT_REGISTERED");
  assert.deepEqual((await admin()).unmet, []);
  const job = (await admin()).inquiries[0].job;
  await admin({ job, reference: "fictional-permit-1" });
  await compare(1);
  assert.deepEqual((await admin()).unmet, [
    { reason: "OPERATION_NOT_REGISTERED", count: 1 },
  ]);
  await admin({ job, reference: "" });
  assert.deepEqual((await admin()).unmet, []);
  await change({ profileEnabled: true });
  const on = await compare(1);
  assert.equal(on.a.totalUsd, 31.7, JSON.stringify(on.a));
  assert.notEqual(on.a.envelopeHash, before.a.envelopeHash);
  assert.equal(on.nodes[0].answers[0].refuseCode, "OPERATION_NOT_REGISTERED");
  for (const mutate of [
    (d) => (d.machining.removalIn = 2),
    (d) => (d.species = d.requestedSpecies = "walnut"),
  ]) {
    const w = structuredClone(wire);
    mutate(w.packages[0].definition);
    assert.equal((await ask(w)).status, "REFUSED");
  }
  await change({ parent: { onHand: 0, cents: 3300 } });
  assert.equal((await ask(wire)).refuseCode, "STOCK_UNAVAILABLE");
  await change({ parent: { onHand: 1, cents: 3300 } });
  assert.equal((await ask(wire)).totalUsd, 33);
  await change({ profileEnabled: false });
  assert.equal((await ask(wire)).refuseCode, "OPERATION_NOT_REGISTERED");
  assert.deepEqual(prices(await compare()), prices(first));
  const stock = "sku,on_hand,price_cents\nSPF-2X4-8,50,490";
  await change({ stock });
  await admin(
    { basis: (await admin()).basis, stock: stock + "\nSPF-2X4-8,2,450" },
    two.keys.manager,
    422,
  );
  await admin({ basis: "stale", profileEnabled: true }, two.keys.manager, 409);
  await change({ terms: { E01: "priced" } });
  assert.deepEqual(prices(await compare()), [14.31, 14.91]);
  await change({ terms: { E01: "included" } });
  await change({ minimumCents: 2000 });
  assert.equal((await compare()).a.refuseCode, "ADMIN_HOLD");
  await change({ minimumCents: 0 });
  assert.equal((await api("accept", first.decision)).receiptId, undefined);
  assert.equal((await admin()).reservations.length, 0);
  await change({ minutes: 360, queue: 360 });
  assert.notEqual((await compare()).a.status, "SUPPORTABLE");
  await change({ minutes: 360, queue: 0 });
  const last = await compare();
  assert.deepEqual(prices(last), [14.31, 14.41]);
  const decision = last.decision;
  for (const x of [
    { consent: false },
    { offerId: "changed" },
    { revision: "changed" },
  ])
    assert.equal(
      (await api("accept", { ...decision, ...x })).receiptId,
      undefined,
    );
  assert.equal((await admin()).reservations.length, 0);
  const receipt = await api("accept", decision);
  assert.ok(receipt.receiptId, JSON.stringify(receipt));
  assert.equal(receipt.physicalRelease, false);
  assert.equal((await api("accept", decision)).receiptId, receipt.receiptId);
  const original = calls.find((c) => c.reply.receiptId);
  const forged = structuredClone(original.payload);
  forged.offer.totalCents++;
  const tampered = await fetch(original.url, {
    ...original.init,
    body: JSON.stringify(forged),
  });
  assert.equal((await tampered.json()).refuseCode, "PREVIEW_REVISION_MISMATCH");
  await admin(
    {
      basis: (await admin()).basis,
      stock: "sku,on_hand,price_cents\nSPF-2X4-8,0,490",
    },
    two.keys.manager,
    422,
  );
  assert.deepEqual(
    await (await fetch(original.url, original.init)).json(),
    original.reply,
  );
  assert.equal((await admin()).reservations.length, 1);
  const other = new DatabaseSync(join(dir, "store-one.sqlite"), {
    readOnly: true,
  });
  assert.equal(other.prepare("SELECT count(*) AS n FROM jobs").get().n, 0);
  other.close();
  await app.stores.pop().close();
  const down = await compare();
  assert.equal(down.nodes[0].ok, false);
  assert.deepEqual(down.nodes[0].answers, []);
  assert.equal(down.a.status, "SUPPORTABLE");
  await app.close();
  const restarted = await start(dir, undefined, fetch, true);
  try {
    const node = restarted.stores[0];
    const v = await (
      await fetch(node.base + "/desk", {
        headers: { authorization: "Bearer " + node.keys.manager },
      })
    ).json();
    assert.equal(v.reservations.length, 1);
    assert.equal(v.reservations[0].id, receipt.receiptId);
    assert.equal(v.profile.registered, false);
  } finally {
    await restarted.close();
  }
});
test("published deck ledger and six independent cases", () => {
  const r = ledger(...cases[0].slice(1));
  assert.deepEqual(
    [r.a, r.b, r.prep, r.ya, r.yb],
    [552500, 534300, 16700, 54000, 69200],
  );
  assert.deepEqual(
    cases.map(([, ...inputs]) => {
      const { floor, ceiling, yard, customer } = ledger(...inputs);
      return [floor, ceiling, yard, customer];
    }),
    [
      [16100, 49500, 15200, 18200],
      [16100, 22500, 15200, -8800],
      [32100, 49500, -800, 18200],
      [51100, 49500, -19800, 18200],
      [16100, 0, 15200, -31300],
      [16700, 0, 14600, -31300],
    ],
  );
  assert.equal(ledger(11, 0, 0, 200, 49500).customer, 0);
  assert.equal(ledger(11, 0, 0, 200, 16100).yard, 0);
});

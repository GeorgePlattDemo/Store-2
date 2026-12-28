import { mount } from "./deck.mjs";
const $ = (id) => document.getElementById(id);
mount($("deck"));
for (const id of ["yard", "case"])
  $(id).onclick = () => {
    $("deck").hidden = id === "yard";
    $("manager").hidden = id === "case";
    for (const item of ["yard", "case"])
      $(item).classList.toggle("active", item === id);
  };
let key = "",
  state;
const esc = (x) =>
  String(x)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;");
const json = (x) => "<pre>" + esc(JSON.stringify(x, null, 2)) + "</pre>";
const panel = (id, title, content) =>
  '<details class="card" id="' +
  id +
  '"><summary>' +
  title +
  "</summary>" +
  content +
  "</details>";
const form = (id, html, label = "Publish changes") =>
  '<form id="' +
  id +
  '">' +
  html +
  '<button class="primary">' +
  label +
  "</button></form>";
function field(name, value) {
  const attrs =
    typeof value === "boolean"
      ? 'type="checkbox" ' + (value ? "checked" : "")
      : (typeof value === "number" || value === null
          ? 'type="number" min="0" step="1" '
          : 'maxlength="180" ') +
        (value === null || name.endsWith("quoteCents") ? "" : "required ") +
        'value="' +
        esc(value ?? "") +
        '"';
  return '<input name="' + name + '" ' + attrs + ">";
}
const fields = (o) =>
  '<div class="actions">' +
  Object.entries(o)
    .map(
      ([label, [name, value]]) =>
        "<label>" + esc(label) + " " + field(name, value) + "</label>",
    )
    .join("") +
  "</div>";
const select = (name, value, choices) =>
  "<label>" +
  name +
  '<select name="' +
  name +
  '">' +
  choices
    .map(
      (v) =>
        "<option " + (v === value ? "selected" : "") + ">" + v + "</option>",
    )
    .join("") +
  "</select></label>";
function worksheet(name, rows) {
  return form(
    name,
    rows
      .map(
        (r, i) =>
          '<div class="item">' +
          esc(r.name || r.area) +
          (r.name
            ? r.permitted && r.available && r.quoteCents !== null
              ? " · Ready for manual review"
              : " · Hold"
            : "") +
          fields(
            Object.fromEntries(
              Object.entries(r)
                .filter(([k]) => !["area", "name"].includes(k))
                .map(([k, v]) => [k, [i + "-" + k, v]]),
            ),
          ) +
          "</div>",
      )
      .join(""),
    "Save worksheet",
  );
}
function inventory(s) {
  return panel(
    "stock",
    "Stock and prices",
    "<p>Enter only recounted rows. The yard selects eligible parents from free inventory. Counts expire after 24 hours. Prices are cents per piece.</p>" +
      '<div class="scroll"><table><thead><tr><th>SKU</th><th>Species · grade</th><th>Count</th><th>Held</th><th>Cents</th><th>Counted</th></tr></thead><tbody>' +
      s.rows
        .map(
          (r) =>
            "<tr><td>" +
            r.storeSku +
            "</td><td>" +
            r.species +
            " · " +
            r.grade +
            "</td><td>" +
            r.onHand +
            "</td><td>" +
            r.allocated +
            "</td><td>" +
            Math.round(r.sellingPrice * 100) +
            "</td><td>" +
            new Date(r.countAt ?? s.stockAt).toLocaleString() +
            "</td></tr>",
        )
        .join("") +
      "</tbody></table></div>" +
      form(
        "csv",
        '<label>Manual or pasted CSV<textarea rows="4" name="stock" required>sku,on_hand,price_cents\n</textarea></label>',
        "Confirm counts and prices",
      ) +
      "<h3>Profile parent · select pine 1×8×120</h3>" +
      form(
        "parent",
        fields({
          "On hand": ["onHand", s.parent.onHand],
          "Unit cents": ["cents", s.parent.cents],
        }),
        "Confirm parent count",
      ),
  );
}
function decisions(v) {
  const unique = new Map(
    v.inquiries.filter((r) => r.answer.refuseCode).map((r) => [r.job, r]),
  );
  return (
    panel(
      "records",
      "Requests and decisions",
      v.inquiries
        .map(
          (r) =>
            '<div class="item">' +
            esc(
              r.pkg.packageId +
                " · " +
                r.pkg.revisionId +
                " · " +
                r.answer.status +
                " · " +
                (r.answer.refuseCode ?? "$" + r.answer.totalUsd),
            ) +
            "<details><summary>Disclosed requirement and answer</summary>" +
            json(r) +
            "</details></div>",
        )
        .join("") +
        "<h3>Offers and receipts</h3>" +
        json(v.offers) +
        "<h3>Reserved work</h3>" +
        json(v.reservations),
    ) +
    panel(
      "demand",
      "Unmet demand",
      "<p>Count each owner and package once per refusal reason across retries and revisions. Record a fictional external permission reference for local aggregation only. Clear it to withdraw. This exercise cannot verify consent or authorize research sharing. Ask a partner for a quote before buying equipment.</p>" +
        json(v.unmet) +
        [...unique.values()]
          .map((r, i) =>
            form(
              "permit" + i,
              '<input type="hidden" name="job" value="' +
                r.job +
                '"><label>' +
                esc(r.pkg.packageId) +
                " · " +
                r.job.slice(7, 15) +
                " · " +
                (v.consent.includes(r.job) ? "Included" : "Excluded") +
                '<input name="reference" maxlength="48" placeholder="Permission reference"></label>',
              "Update permission",
            ),
          )
          .join(""),
    ) +
    panel("history", "Manager changes", json(v.policies))
  );
}
function render(v) {
  const { s, profile } = v;
  const open = [...document.querySelectorAll("#panels details[open]")].map(
    (d) => d.id,
  );
  $("work").hidden = false;
  $("login").hidden = true;
  $("revision").textContent = "TRIAD-PRO-02 · Revision " + s.version;
  $("stats").innerHTML = [
    ["Free staff minutes", Math.floor(s.seconds / 60)],
    ["Far-edge profile", s.profileEnabled ? "Registered" : "Off"],
    ["Offers issued", v.offers.length],
    ["Reservations", v.reservations.length],
  ]
    .map(
      ([k, n]) => "<div><small>" + k + "</small><span>" + n + "</span></div>",
    )
    .join("");
  const codes = {
    B01: "End sanding",
    E01: "Two extra removable tags",
    E07: "Printed list",
    B08: "Vacuuming",
  };
  $("panels").innerHTML =
    inventory(s) +
    panel(
      "cell",
      "Operations and registration",
      "<p>Existing work covers two SPF 2×4 parts, parallel 30° face miters and centered spots. The optional operation applies only to a select pine parent. Registration never commissions a machine.</p>" +
        form(
          "operations",
          fields(
            Object.fromEntries(
              Object.entries(s.operations).map(([op, enabled]) => [
                op,
                [op, enabled],
              ]),
            ),
          ),
          "Publish existing operations",
        ) +
        json(profile) +
        form(
          "register",
          "",
          s.profileEnabled
            ? "Withdraw far-edge profile"
            : "Register far-edge profile",
        ),
    ) +
    panel(
      "capacity",
      "Capacity and policy",
      "<p>FULL_CELL permits bounded offers only. QUOTE_ONLY blocks new reservations. OFF holds new evaluations. Queue minutes exclude this desk’s reservations. Priority and exceptions guide manual review.</p>" +
        form(
          "policy",
          select("participationLevel", s.participationLevel, [
            "FULL_CELL",
            "QUOTE_ONLY",
            "OFF",
          ]) +
            fields({
              "Shift minutes": ["minutes", s.minutes],
              "Other queue minutes": ["queue", s.queue],
              "Pickup minimum ¢": ["minimumCents", s.minimumCents],
              "Lead days": ["leadDays", s.leadDays],
              Priority: ["priority", s.priority],
              Exceptions: ["exceptions", s.exceptions],
            }),
        ),
    ) +
    panel(
      "terms",
      "Pickup services",
      "<p>One brace pair. Turning off required work prevents a complete offer. Assembly and finishing remain with the customer.</p>" +
        form(
          "services",
          Object.entries(codes)
            .map(
              ([k, label]) =>
                '<div class="item">' +
                label +
                select(
                  k,
                  s.terms[k],
                  k === "B08"
                    ? ["included", "off"]
                    : ["included", "priced", "off"],
                ) +
                "</div>",
            )
            .join(""),
        ),
    ) +
    panel(
      "interview",
      "Service interview · A–I",
      "<p>Proposals only. Record one scope and exclusion per line. Selecting a proposal supplies no capacity or offer.</p>" +
        worksheet("proposals", s.proposals),
    ) +
    panel(
      "connections",
      "Provider relationships",
      "<p>Fictional planning records only. Blank means unquoted. Permission, availability and a price must all be recorded for follow-up. No information is sent.</p>" +
        worksheet("providers", s.providers),
    ) +
    decisions(v);
  for (const id of open) if ($(id)) $(id).open = true;
}
async function load(change) {
  try {
    const r = await fetch("/desk", {
      method: change ? "POST" : "GET",
      headers: {
        authorization: "Bearer " + key,
        "content-type": "application/json",
      },
      body: JSON.stringify(change),
    });
    const v = await r.json();
    if (!r.ok) throw Error(v.error);
    state = v;
    render(v);
    $("notice").textContent = change ? "Saved. Recheck any open offers." : "";
  } catch (e) {
    $("notice").textContent = "Desk request failed · " + e.message;
  }
}
$("login").onsubmit = (e) => {
  e.preventDefault();
  key = $("key").value.trim();
  $("key").value = "";
  load();
};
$("refresh").onclick = () => load();
$("panels").onsubmit = (e) => {
  e.preventDefault();
  const f = e.target,
    id = f.id,
    values = Object.fromEntries(new FormData(f));
  for (const input of f.querySelectorAll("input")) {
    if (input.type === "number")
      values[input.name] = input.value === "" ? null : input.valueAsNumber;
    if (input.type === "checkbox") values[input.name] = input.checked;
  }
  if (id.startsWith("permit")) return load(values);
  let change = values;
  if (id === "register") change = { profileEnabled: !state.s.profileEnabled };
  if (id === "operations") change = { operations: values };
  if (id === "services") change = { terms: values };
  if (id === "parent") change = { parent: values };
  if (["providers", "proposals"].includes(id)) {
    const rows = structuredClone(state.s[id]);
    for (const [name, value] of Object.entries(values)) {
      const [index, k] = name.split("-");
      rows[index][k] = value;
    }
    change = { [id]: rows };
  }
  load({ ...change, basis: state.basis });
};

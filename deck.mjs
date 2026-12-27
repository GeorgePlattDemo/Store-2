// DECK-CASE-SPECIMEN-1, revision 1. Offline arithmetic only. No StorePort calls.
export const cases = [
  ["Base", 11, 0, 0, 200],
  ["Five hours saved", 5, 0, 0, 200],
  ["Extra handling", 11, 16000, 0, 200],
  ["Peak slot", 11, 0, 35000, 200],
  ["No field savings", 0, 0, 0, 200],
  ["No field or counter savings", 0, 0, 0, 800],
];
export function ledger(hours, handling, displaced, counter, fee = 31300) {
  if (
    ![hours, handling, displaced, counter, fee].every(
      (n) => Number.isSafeInteger(n) && n >= 0 && n <= 1e8,
    ) ||
    hours > 52 ||
    ![200, 800].includes(counter)
  )
    throw Error("Check the ledger inputs.");
  const invoice = 295000 + 9500,
    common = 236000 + 4200 + 9500;
  const prep = [
    [45, 2800],
    [45, 2800],
    [15, 2800],
    [15, 2800],
    [38, 9000],
    [38, 3000],
  ].reduce((sum, [minutes, rate]) => sum + (minutes * rate) / 60, 3500);
  const floor = prep + handling + displaced + counter - 800,
    ceiling = hours * 4500;
  const a = invoice + 52 * 4500 + 14000,
    b = invoice + fee + (52 - hours) * 4500 + 14000;
  const ya = invoice - common - 800,
    yb = invoice + fee - common - counter - prep - handling - displaced;
  return {
    a,
    b,
    ya,
    yb,
    invoice,
    fee,
    prep,
    floor,
    ceiling,
    yard: yb - ya,
    customer: a - b,
  };
}
const money = (n) =>
  (n / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });
const steps = [
  [
    "Owner 01",
    "R1",
    "Confirm the reviewed 48-inch stair and destination",
    "Design scope recorded",
  ],
  [
    "Branch 02",
    "B1",
    "Check matching 2×10×16 stock and the shop slot",
    "Matching stock and capacity assumed. Stringer notching refused.",
  ],
  [
    "Field crew 03",
    "F1",
    "Retain stringers and site-dependent work",
    "Field exclusions acknowledged",
  ],
  [
    "Yard 02",
    "P1",
    "Select B and assign the 96 eligible cuts",
    "Stock and slot assumed reserved in this example",
  ],
  [
    "Shop 04",
    "Q1",
    "Check, label and pack in installation order",
    "First-piece and bundle checks recorded",
  ],
  [
    "Carrier 05",
    "D1",
    "Take the defined load to the reviewed destination",
    "Load and condition recorded",
  ],
  [
    "Receiver 06",
    "H1",
    "Check counts and record delivery exceptions",
    "Receipt recorded. Fit still open.",
  ],
  [
    "Field crew 03",
    "F2",
    "Verify fit and record corrections",
    "Fictional field closeout recorded",
  ],
  [
    "Owner 01",
    "R2",
    "Return the outcome to the local case record",
    "Original retained. No research sharing.",
  ],
];
export function mount(root) {
  root.innerHTML = `<div class="kicker">Offline specimen 01 · Revision 1 · Before tax</div>
 <h1>What should arrive on the truck?</h1>
 <p>One 12 × 16 ft deck, 9 ft above grade, with a 48-inch stair and landing. Both deliveries assume the same reviewed design. Fictional comparison only. No construction drawings or executable order.</p>
 <div class="grid"><div class="card"><h2>Who does the work?</h2>
 <div class="scroll"><table><tr><th>Work</th><th>A · Stock</th><th>B · Prepared</th></tr>
 <tr><td>Framing lengths</td><td>Crew</td><td>24 yard cuts</td></tr>
 <tr><td>Treads and risers</td><td>Crew</td><td>32 yard cuts</td></tr>
 <tr><td>Rails and infill</td><td>Crew</td><td>40 yard cuts</td></tr>
 <tr><td>Identification</td><td>Crew</td><td>Yard bundles</td></tr>
 <tr><td>Site fit and installation</td><td>Crew</td><td>Crew</td></tr></table></div>
 <p>The crew retains decking, footings, attachment, flashing, post trim, stair and guard fit, fastening and site checks.</p>
 <p class="refusal">Stringer notching refused. The crew keeps layout and notching in both cases.</p>
 <a href="/DECK-CASE.md">Inspect the ledger and trial conditions</a></div>
 <form id="inputs" class="card"><h2>Change the assumptions</h2>
 <label>Starting case<select id="preset">${cases.map(([name], i) => '<option value="' + i + '">' + name + "</option>").join("")}</select></label>
 <div class="actions"><label>Field hours saved<input name="hours" type="number" min="0" max="52" required></label>
 <label>Preparation fee ($)<input name="fee" type="number" min="0" max="1000000" step=".01" required></label></div>
 <div class="actions"><label>Extra handling ($)<input name="handling" type="number" min="0" max="1000000" step=".01" required></label>
 <label>Lost contribution ($)<input name="displaced" type="number" min="0" max="1000000" step=".01" required></label></div>
 <label><input name="counter" type="checkbox"> Reduce counter time from 10 to 2½ minutes</label>
 <small>Both invoices include $2,950 in stock and one $95 delivery. Stock delivery assumes 52 field hours at $45. Both cases allow $140 for rework. Preparation uses two shop hours and 38 overlapping machine minutes, plus $35 in supplies.</small></form></div>
 <div id="results" aria-live="polite"></div>
 <details class="card"><summary>Follow delivery B · Fictional receipts</summary>
 <p>Follow the published base case separately from the adjustable ledger. Each receipt belongs only to this page. No stock, payment or production event occurs.</p>
 <div class="actions"><button id="next" class="primary"></button><button id="refer">Explore stair-shop referral</button><button id="reset">Reset walk-through</button></div>
 <p id="specialist"></p><ol id="trail"></ol><pre id="outcome"></pre></details>
 <details class="card"><summary>Would another machine earn its space?</summary><p>Start with existing services. Count distinct requests lost to the same constraint with permission. Compare a partner quote, an extra shift and a new capability against doing nothing. On the yard desk, register the bounded pine profile, repeat the request and withdraw it. A modeled answer still requires separate engineering review before any physical trial.</p></details>`;
  const get = (id) => root.querySelector("#" + id);
  const f = get("inputs"),
    fields = f.elements;
  f.onsubmit = (e) => e.preventDefault();
  function draw() {
    const out = get("results");
    if (!f.checkValidity()) {
      out.textContent = "Check the inputs before comparing.";
      return;
    }
    const cents = (k) => Math.round(fields[k].valueAsNumber * 100);
    const r = ledger(
      fields.hours.valueAsNumber,
      cents("handling"),
      cents("displaced"),
      fields.counter.checked ? 200 : 800,
      cents("fee"),
    );
    const verdict =
      r.floor >= r.ceiling
        ? "No fee gives both parties a gain."
        : r.customer < 0
          ? "A costs the contractor less."
          : r.yard < 0
            ? "The yard would need to reprice or decline."
            : r.yard * r.customer === 0
              ? "One party breaks even."
              : "Both gain at this fee.";
    const row = (label, a, b) =>
      "<tr><td>" +
      label +
      "</td><td>" +
      money(a) +
      "</td><td>" +
      money(b) +
      "</td></tr>";
    out.innerHTML = `<div class="stats">${[
      ["Contractor saving", r.customer],
      ["Yard change", r.yard],
      ["Yard floor", r.floor],
      ["Contractor ceiling", r.ceiling],
    ]
      .map(
        ([label, n]) =>
          "<div><small>" +
          label +
          "</small><span>" +
          money(n) +
          "</span></div>",
      )
      .join("")}</div>
 <div class="card"><h2>${verdict}</h2><div class="scroll"><table><tr><th>Compared scope</th><th>A · Stock</th><th>B · Prepared</th></tr>
 ${row("Yard invoice", r.invoice, r.invoice + r.fee)}${row("Contractor cost", r.a, r.b)}
 ${row("Yard costs", r.invoice - r.ya, r.invoice + r.fee - r.yb)}${row("Yard contribution", r.ya, r.yb)}</table></div>
 <small>Contribution is revenue less the listed costs. Recoverable hours depend on avoided labor or saleable capacity.</small></div>`;
  }
  function preset() {
    const [, hours, handling, displaced, counter] = cases[+get("preset").value];
    fields.hours.value = hours;
    fields.handling.value = handling / 100;
    fields.displaced.value = displaced / 100;
    fields.fee.value = 313;
    fields.counter.checked = counter === 200;
    draw();
  }
  get("preset").onchange = preset;
  f.oninput = draw;
  preset();
  let receipts = [];
  function update() {
    get("next").hidden = receipts.length === steps.length;
    get("next").textContent = steps[receipts.length]?.[2] || "Completed";
    get("outcome").textContent =
      receipts.length === steps.length
        ? JSON.stringify(
            {
              case: "DECK-CASE-SPECIMEN-1",
              revision: 1,
              fictional: true,
              physicalRelease: false,
              selected: "B",
              ledger: ledger(...cases[0].slice(1)),
              receipts,
            },
            null,
            2,
          )
        : "";
  }
  get("next").onclick = () => {
    const [party, offer, scope, result] = steps[receipts.length];
    receipts.push({ party, offer, scope, result, receipt: "SIM-" + offer });
    const li = document.createElement("li");
    li.textContent = party + " · " + offer + " / SIM-" + offer + " · " + result;
    get("trail").append(li);
    update();
  };
  get("refer").onclick = () =>
    (get("specialist").textContent =
      "Stair shop 07 · Inquiry S1 · No offer or receipt. Obtain permission and a separate quote before replacing the field scope.");
  get("reset").onclick = () => {
    receipts = [];
    get("trail").replaceChildren();
    get("specialist").textContent = "";
    update();
  };
  update();
}

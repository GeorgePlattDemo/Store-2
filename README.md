# Store Two | What should arrive on the truck?

*Connect what the yard does today. Add what it can do tomorrow.*

G2 · The professional yard business case, two-yard exchange and wider fulfillment network.

A contractor who buys a deck package from the yard already pays someone to cut the lumber. Which cuts would the contractor pay the yard to make before the truck leaves?

Consider two deliveries to the same house. The first carries the boards, hardware and supplies on the pick list. The second includes checked rail pieces in numbered bundles, in the order the crew needs them. The decking still comes long. The contractor wants to select the boards and establish the finished edge on site.

The person who pulls the order knows the stock. The dispatcher knows what must come off first. The carpenter knows which dimensions depend on the house. A useful service keeps those decisions intact.

Store Two is a working, locally modeled professional yard. It uses Store One's evaluator and the same Program-governed interfaces, with its own stock, capabilities, prices, services and commercial decisions. A yard could participate with the equipment and relationships it already has. Adding a registered Scan-to-Build cell is an option, not a condition of joining.

[The professional yard](PROFESSIONAL-YARD.md) · [One deck, two deliveries](DECK-CASE.md) · [Optional STB cell](STB-CELL-OPT-IN.md) · [Store agent doctrine](STORE-AGENT-DOCTRINE.md) · [Run the local comparison](#follow-one-job)

## Follow the order past the counter

The [December 2026 UNC Charlotte study](https://github.com/GeorgePlattDemo/3d-solutions-program/blob/main/research/Charlotte-Report-and-Evidence.md#report--pdf-page-17) found that one large residential supplier could prepare a routine deck-material order at its counter in about ten minutes. It already cut full units, coordinated specialty work and prioritized larger packages for their greater absolute gross profit. [Existing commercial software](https://github.com/GeorgePlattDemo/3d-solutions-program/blob/main/EVIDENCE.md#existing-commercial-capabilities) can produce takeoffs and itemized lists against yard catalogs.

A buying list tells you what to put on the truck. Scan-to-Build asks what work could already be done when the truck arrives.

## One deck, two ledgers

[Deck specimen 1, revision 1](DECK-CASE.md#the-common-requirement) holds the installed result constant: a 12 × 16 foot deck with stairs. The prepared-work case assigns 24 framing cuts, 32 tread and riser blank cuts and 40 rail and infill cuts to the yard. The crew retains decking, stringer work, attachment, site checks and final fit. The 96 operations are workload assumptions, not approved construction drawings.

| Compared scope, before tax | Materials delivered | Selected preparation |
| --- | ---: | ---: |
| Materials and one delivery | $3,045 | $3,045 |
| Preparation fee | $0 | $313 |
| Field labor at $45/person-hour | 52 hours · $2,340 | 41 hours · $1,845 |
| Rework allowance | $140 | $140 |
| Contractor's direct cost | $5,525 | $5,343 |
| Yard revenue less listed costs | $540 | $692 |

The modeled contractor recovers $182 after paying the preparation fee. The yard gains $152 of contribution after the listed incremental costs, including $167 in preparation costs and an assumed $6 counter-time saving. Occupied machine time and attended work overlap; they must not be charged twice.

Recover only five field hours and the contractor loses $88. Displace $350 of other shop contribution and the yard loses $198. At peak capacity the two parties may be unable to agree on any mutually worthwhile fee.

[Inspect all six cases](DECK-CASE.md#where-the-decision-changes) and [the editable ledger](deck.mjs). These are modeled comparisons, not measured savings. The same question applies to a single replacement shelf: could a suitable remnant and one supported operation earn their keep?

## Follow one job

The working exchange is narrower than the network proposition. Try an instant modeled answer for the same confirmed brace request through two independently configured yards:

| Step | Inspect the result |
| --- | --- |
| 1 · Compare | The initial Store One and Store Two offers are $14.31 and $14.21. Separate stock prices and service terms account for the difference. |
| 2 · Change a yard rule | At the yard desk, change stock, price, available time or pickup terms. The same requirement receives a fresh answer or a refusal. |
| 3 · Confirm | A revised Store Two offer of $14.41 requires fresh approval. The old decision fails; an exact retry returns the same receipt and one simulated reservation. |
| 4 · Add or withdraw an operation | Register the bounded far-edge profile and repeat the alcove request. Store Two returns a [modeled $31.70 answer for one parent board](https://github.com/GeorgePlattDemo/Store-2/blob/25aa7df4cf118bc822235ff1b2c822c8d139e238/verify.mjs#L140-L165). Disable it and refusal returns. Store One's answer remains independent. |
| 5 · Inspect the network boundary | The [two-yard test](verify.mjs) checks selective disclosure, independent manager authority, stale or changed terms, recovery and supplier outage. |

Use Node 24; the full verification workflow uses Python 3.12. Place [Store One](https://github.com/GeorgePlattDemo/store-one/tree/6d12fbd761774cb5b0219af21ee148dcd196645d) and [User-1](https://github.com/GeorgePlattDemo/user-1/tree/fd904868f78804097ec0f427e5823a7337bf31df) beside Store-2 in sibling directories named `store-one` and `user-1`.

Run `node start.mjs` from Store-2. Open the printed Store Two address to explore the ledger or operate the modeled yard with its private manager key. At the printed User-1 address, load Greensboro, choose the yards and preview and confirm package `home-1:0` for the brace or `home-1:1` for the profile. The desk alone runs with `node start.mjs --solo` and Store One.

[Full verification prerequisites](verify.sh) · [Two-yard conformance workflow](.github/workflows/yard.yml) · [Recorded checks](https://github.com/GeorgePlattDemo/Store-2/actions/runs/52230992958) · [Governance](GOVERNANCE.md)

## Connect to the yard, not replace it

The [professional-yard review](PROFESSIONAL-YARD.md) starts with a yard's strengths and limitations, rather than assuming a new machine or new business system.

| Connect | What the yard retains | What could become available to the customer |
| --- | --- | --- |
| Stock and sales | Existing inventory, prices, ERP, credit and delivery policies | Current product and material answers |
| Existing shop | Equipment, staffing, scheduling, inspection and exclusions | Supported cuts, preparation, labeling and packing |
| Optional registered STB cell | Local equipment, approved capability, commissioning and operating authority | Additional bounded machining operations |
| Other suppliers | Separate identities, offers, terms and commitments | Matching stock, specialty components and referrals |
| Local services | Independently qualified service providers, capacity and terms | Delivery, installation, inspection and other services |

Start with a paper or CSV ticket if that is what works. Connect existing software where the yard has permission to do so. The [service interview](PROFESSIONAL-YARD.md#service-interview-for-the-yard) covers collection, preparation, panels, hardware, identification, protection, inspection, assembly and closeout. Checking an item in that interview does not register a capability or book a service.

The [STB cell opt-in](STB-CELL-OPT-IN.md) sets out how a bounded operation could be added or withdrawn. The same requirement should remain intact when the yard changes its capability. No new local CAD/CAM seat or per-order machine program is intended for a supported job; qualification, setup, handling, supervision and inspection still have to be justified.

## From a yard to a network

A lumberyard already sits among mills, manufacturers, other branches, specialty shops, contractors and carriers. A homeowner replacing a roof and windows could reuse source reports in [Home as a Twin](https://github.com/GeorgePlattDemo/user-1#home-as-a-twin), confirm the work, receive separate supplier answers and approve each commitment. Installers retain responsibility for site fit, carriers for delivery, and qualified professionals and authorities for permits and inspections. Outcomes, corrected measurements and receipts return to the owner's record. No participant needs the complete home record simply to answer its part of the question. This is a proposed workflow, not a working booking, permit or payment system.

The industry is already building the connections a yard would need: stock and pricing interfaces, manufacturer specifications, measurement reports, manufacturing and agent tools. Store Two's missing piece is connecting independently governed capabilities to a customer's confirmed requirement without losing it; see the [network integration reference](NETWORK.md).

## Assistance on the yard's side

The customer confirms the definition first; the yard evaluates it against its own stock and registered capabilities. AI proposes; the human confirms; the Store decides. The proposed [store agent doctrine](STORE-AGENT-DOCTRINE.md) describes a bounded agent representing the yard. It could investigate a missing board, an available slot at a sister branch, a permitted specialty referral or a different delivery sequence. It may propose an alternative; it cannot silently change the customer's definition.

The useful result is a traceable answer, not a convincing conversation. Each provider retains its own authorization, price and decision. A referral is not a reservation. A changed offer needs a new decision. An agent does not register machinery, approve undocumented substitutions, spend money or authorize physical work. Store Two does not run a store agent yet.

Automation doesn't inherit authority from competence. It earns permission to proceed through verification.

## What is simulated or modeled

The independent yard exchange, scoped registration, policy changes and simulated receipt recovery work locally at the tested revisions. The configurable deck ledger is offline, not a full multipart StorePort offer. Provider and wider service entries are planning records.

The next contract increment must carry identified parts and operation responsibilities without omissions, provider-specific commitments, dependencies, exceptions and revision-bound closeout records. Live inventory, ERP, external AI, measurement, trade, payment and carrier connections have not been established here. No physical release or measured production savings are claimed.

## An invitation to examine one order

| If your work involves… | What would help |
| --- | --- |
| Yards, estimating or dispatch | Identify one existing order, the work worth adding and the slot or margin it would displace. |
| Contractors or installation | Mark the work you would buy prepared and the work you must keep on site. |
| Manufacturing, software or AI | Test an adapter, a refused operation or an unauthorized handoff without changing the requirement. |
| Workforce or education | Measure training and supervision required; assess the employee's opportunity to advance. |
| Forestry, sustainability or logistics | Trace one board, its remnant, source and trips before claiming an environmental benefit. |
| Research or economic development | Connect one willing yard and contractor to a bounded, independently assessed trial. |

The founder's field observation that some yards hesitate to train cut specialists because customers may recruit them is a reason to investigate the workforce design, not a representative survey finding. [Program's workforce evidence](https://github.com/GeorgePlattDemo/3d-solutions-program/blob/main/EVIDENCE.md#workforce-evidence-and-its-limits) and the [professional yard](PROFESSIONAL-YARD.md) identify what needs measuring.

[Bring an anonymized example](https://github.com/GeorgePlattDemo/3d-solutions-program/discussions/1). A contractor who would keep every cut on site has answered the opening question. Knowing why may save a yard an equipment purchase.

## Ecosystem map

G0 establishes the deterministic reference. G1 extends it to the owner and independent yard. G2 examines the network and the yard's business case. These are evidence increments, not physical-readiness levels.

| Repository | Responsibility |
| --- | --- |
| [Program](https://github.com/GeorgePlattDemo/3d-solutions-program) | Establish the research questions, shared definitions and contracts. |
| G0 · [System](https://github.com/GeorgePlattDemo/new-system) | Turn customer choices into a confirmed definition. |
| G0 · [Store Zero](https://github.com/GeorgePlattDemo/store-zero) | Evaluate stock and operations, return a price and virtually replay the work. |
| G1 / G2 · [User-1](https://github.com/GeorgePlattDemo/user-1) | Keep the home record and disclose only the selected work. |
| G1 · [Store One](https://github.com/GeorgePlattDemo/store-one) | Answer independently under the yard's own terms. |
| G2 · [Store Two](https://github.com/GeorgePlattDemo/Store-2) | Compare professional yard offers and examine the fulfillment business case. |

[Program Definitions 2.0](https://github.com/GeorgePlattDemo/3d-solutions-program/blob/main/docs/DEFINITIONS.md) and [StorePort 2.1.0](https://github.com/GeorgePlattDemo/3d-solutions-program/blob/main/docs/contracts/storeport-v2/README.md) govern the common meaning and exchanges. The [Review package](https://github.com/GeorgePlattDemo/scan-to-build-review) preserves the original architectural vision. The code may evolve; the owner's requirement, each supplier's authority and verified evidence must survive.

*The right material. The right work. The right place.*

3D Solutions LLC · Greensboro, North Carolina

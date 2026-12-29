# Store Two | Network integration reference

*Research and integration candidates, 29 December 2026. This is not a claim of live integrations or a new specification.*

A professional yard is already part of a network. Store Two asks how the capabilities of that network can be made available against a customer's confirmed need while preserving the yard's existing systems, supplier relationships and independent decisions.

[Program](https://github.com/GeorgePlattDemo/3d-solutions-program) owns research, shared [Definitions 2.0](https://github.com/GeorgePlattDemo/3d-solutions-program/blob/main/docs/DEFINITIONS.md) and [StorePort](https://github.com/GeorgePlattDemo/3d-solutions-program/blob/main/docs/contracts/storeport-v2/README.md). This reference identifies possible connection points for Store Two, not a competing authority. Use the [professional yard](PROFESSIONAL-YARD.md), [cell opt-in](STB-CELL-OPT-IN.md) and [store agent doctrine](STORE-AGENT-DOCTRINE.md) for the local arrangements.

## Start with what works

The [UNC Charlotte study](https://github.com/GeorgePlattDemo/3d-solutions-program/blob/main/research/Charlotte-Report-and-Evidence.md#report--pdf-page-17) reports approximately ten minutes for one supplier's routine deck-material order at the counter. Existing takeoff software, order systems, equipment and delivery networks are the baseline. The proposed improvement is a customer channel that can extend the pick list to defined work, return a modeled price for supported operations, and let each business decide what it will furnish. Compare a real yard's existing process before adding an adapter or equipment.

## Build on what is emerging

The opportunity is to connect rather than recreate established systems. [Program evidence](https://github.com/GeorgePlattDemo/3d-solutions-program/blob/main/EVIDENCE.md) provides the broader research baseline. The following are candidate interfaces and research directions, not integrations claimed by Store Two.

| Existing or emerging work | Possible connection |
| --- | --- |
| [BisTrack API](https://www.epicor.com/en-us/products/enterprise-resource-planning-erp/bistrack/bistrack-api/), [DMSi Agility](https://www.dmsi.com/products/agility-erp/), [ABC Supply API](https://apidocs.abcsupply.com/getting-started/) | Permissioned stock, account pricing, supplier orders and delivery updates |
| [EagleView reports](https://www.eagleview.com/blog/eagleview-one-now-delivers-complete-exterior-property-intelligence/), [ProVia dealer workflow](https://www.provia.com/article/request-quote-feature/), [buildingSMART](https://www.buildingsmart.org/end-of-year-2026/) | Reusable source geometry and manufacturer specifications, subject to revision and fit checks |
| [CESMII i3X](https://www.cesmii.org/news/cesmii-releases-i3x-1-0), [ModuleWorks 2026.12](https://www.moduleworks.com/software-components/whats-new/software-release-2026-12/), [Siemens Designcenter](https://news.siemens.com/en-us/siemens-designcenter-2026-updates/) | Discoverable manufacturing data, reusable machining software and independently verified capability adapters |
| [GS1 EPCIS](https://ref.gs1.org/standards/epcis/2.0.0/), [EC3](https://docs.buildingtransparency.org/ec3/api-and-integrations) | Material origin, shipment and transformation events, environmental product evidence |
| [OpenAI Agents SDK](https://developers.openai.com/api/docs/guides/agents/define-agents), [Universal Commerce Protocol](https://developers.googleblog.com/under-the-hood-universal-commerce-protocol-ucp/) | Scoped investigation, supplier discovery, consented handoffs and commercial interfaces |

Japan's [December 25 Building Lifecycle DX Strategy](https://www.mlit.go.jp/report/press/house05_hh_001177.html) and [December 23 housing-history working group](https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_tk4_000339.html) put persistent building information, technical capability and resource circulation in the same discussion. They are relevant independent directions, not evidence that the complete proposed supply chain has been achieved.

The [Kyoto University research preprint of December 18](https://arxiv.org/abs/2612.30539) describes an AI-assisted port of approximately 110,000 lines of production computational-fluid-dynamics code, with independently verified bitwise-identical outputs under the tested conditions. Its significance here is the disciplined acceptance criterion, not proof that AI can safely commission a machine, verify building measurements or replace engineering judgment.

## Candidate connections and the questions they must answer

| Area | Practical entry point | Verification before use |
| --- | --- | --- |
| Existing yard operations | CSV or an authorized ERP adapter providing catalog, stock, service capacity and pricing | Freshness, units, branch identity and exceptions reconcile with the existing yard records. An expired count cannot silently become availability. |
| Manufacturer and specialty supply | Source product specification, configuration reference, tolerances and lead time from the manufacturer or authorized dealer | Preserve exact revision; do not infer that a product specification verifies an opening or guarantees installation fit. |
| Measurement and plan sources | Permissioned report, scan, takeoff or plan export into User-1, with provenance | Retain source, units, uncertainty and conflicts; owner confirms requirements. Selectively disclose only the relevant work. |
| Machining | Existing equipment or optional registered bounded STB operation; shared evaluator at its adopted revision | Check job scope, material and capability without reinterpreting the requirement. Registration and digital evaluation do not confer physical release. |
| Independent supply, trade and logistics | A branch, carrier, specialist, licensed installer or debris service answers a scoped request | Preserve provider identity, expiration, conditions, capacity and separate offers. A referral cannot be accepted as a booking. Credential and permit decisions remain with the responsible authorities. |
| Materials and outcomes | Lot or source identifiers, environmental product declarations where available, delivery, inspection, and correction events | Reconcile quantities, provenance, custody and exceptions. Missing origin or lifecycle information stays unknown. Local origin alone is not proof of lower carbon. |
| Agents and commercial interfaces | Provider-neutral scoped tools for lookup, proposal, review, acceptance and receipt reconciliation | Separate read from write permissions; exact customer consent for commitments; preserve revocation, audit trail and idempotent recovery. Leave financing and payments to authorized providers. |

## One requirement, several independent answers

Consider a homeowner replacing a roof and windows. The home record holds the existing source reports. The owner confirms the needed outcome and approves only the relevant disclosures. A yard, manufacturer or dealer may answer for materials and prepared components; an installer for site-dependent work; a carrier for its delivery window; and a debris service for removal. An authorized professional or authority resolves any required permit or inspection. A compatible schedule is a proposal until the relevant parties have committed. No participant needs the entire home record to answer a specific work package.

A useful combined view would preserve each offer, its scope, price, expiry, exclusions, dependencies, and status without creating an invented aggregate commitment. The owner could change or decline an option. The affected parties must be asked again if a change alters their terms. Actual delivery, inspection, warranty and corrected measurements would return to the home record as separately attributable outcomes. A payment or finance provider could subsequently process approved commitments under its own authority; no such connection is established here.

## What to prove next, without replacing existing software

1. Reuse the current two-yard brace specimen. Verify separate supplier answers, withdrawal of a capability, explicit acceptance and exact receipt recovery against the adopted Program contract.
2. Agree through Program on a multipart contract for the deck specimen. Preserve part identities, operation-level responsibility, remaining site work and every unresolved requirement.
3. Use one controlled modeled supplier or service adapter first. Demonstrate that a missing or unavailable dependency remains visible; a changed offer cannot inherit consent; repeated requests cannot duplicate a commitment.
4. Demonstrate outcome write-back to the owner's record using test data. Preserve original versus corrected facts, provider identity, dates and source evidence.
5. Test a permissioned export or sandbox from an existing provider when available. Assess onboarding effort, maintenance, contractual permissions and economics before integrating live accounts.

The [current test](verify.mjs) and [recorded two-yard workflow](https://github.com/GeorgePlattDemo/Store-2/actions/runs/52230992958) establish the narrower working exchange. The broader network workflow remains a research and integration proposition. No live payments, supplier orders, external AI or physical authorization are established by this document.

[Return to Store Two](README.md) · [Program evidence](https://github.com/GeorgePlattDemo/3d-solutions-program/blob/main/EVIDENCE.md)

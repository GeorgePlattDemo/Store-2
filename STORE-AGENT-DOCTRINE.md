# Store agent doctrine

## Two agents, two authorities, one confirmed requirement

The customer’s Helper helps the owner express intent, identify missing measurements, confirm a revision and understand the choices. The store agent represents the yard. It can examine the disclosed requirement before a refusal, discover an in-scope option, explain an exception and summarize recurring demand afterward. One store agent suffices. Neither agent owns both sides of the decision. [Governance](GOVERNANCE.md) and Program’s controlling requirements remain authoritative; the agent neither sets a competing policy nor replaces the yard’s own commercial decisions.

The yard grants specific, revocable permissions. A permission to read does not permit disclosure to another branch. Permission to query a supplier does not permit acceptance. Keep unrelated home information with the owner and internal costs, margin floors and inventory depth with the yard. Retain only the authorized records for the stated purpose and duration.

The proposed agent works within an approved limit on candidate evaluations. Record the original inquiry, each evaluated candidate, governing facts, reason, time and outcome. Stop when the budget is exhausted or a human decision is necessary. Ordinary software transports records. The deterministic evaluator applies geometry, stock, registered capability, policy, cost and refusal checks. AI may explain these results. It cannot fabricate a fact, change a dimension, override a refusal, expand capability, move money or release work.

A candidate requires evaluation. An offer requires an attributable supplier decision. Acceptance requires the customer’s consent to that exact offer. Physical release remains separate.

## Decisions the yard can delegate for investigation

- A job needs 40 boards and 38 are available. Check eligible longer stock or ask a permitted branch about two matching boards. Keep the transfer cost, source and timing visible. Until confirmed, the shortage remains.
- A crew is booked. Check the next feasible date and setup cost. A later date is a proposal until the customer accepts it.
- A repair may avoid replacement. Request inspection where condition governs feasibility and preserve both alternatives with their respective limitations.
- Cherry machining is unavailable. Explain the refusal. Pine may be examined with permission. A species change requires a newly confirmed requirement and a fresh yard evaluation.

For a modeled hinge case, revision 1 requests four 35 mm cup routings in pine stiles. The yard lacks that operation. Keep all four requests in the refusal record. A center mark, pilot hole and finished cup are different operations. Offer to investigate marked centers with customer-arranged routing, or request a separate specialist answer. If the owner approves the new split, issue revision 2, retain the part identities and evaluate it again. Declining the proposal leaves the original refusal in place. No executable hinge offer is claimed.

A recurring exception becomes a management question. Record how often it occurs, why it occurs and the time spent on it. A manager can approve a revised rule after review. The agent cannot promote a workaround to policy. An expanding queue of routine corrections is evidence that the design is adding labor.

## What the current contract actually carries

| Program 2.1.0 surface | Supported meaning | Boundary |
|---|---|---|
| [Node and routes](https://github.com/GeorgePlattDemo/3d-solutions-program/blob/fac8e69d7781d86fa3d1e84b4f9b8438d1952ef2/docs/contracts/storeport-v2/openapi.yaml#L1-L53) | GET /v1/store-node identifies the node and participation. POST /v1/store-answer receives authorized disclosure. POST /v1/store-accept handles a decision. | A participation label cannot qualify equipment. |
| [Definition and package](https://github.com/GeorgePlattDemo/3d-solutions-program/blob/fac8e69d7781d86fa3d1e84b4f9b8438d1952ef2/docs/contracts/storeport-v2/openapi.yaml#L88-L161) | Package and revision identify selected work. Brace and profile have specific machining structures. | The outdoor kind requires null machining. An operation name cannot carry deck geometry. |
| [Answers and terms](https://github.com/GeorgePlattDemo/3d-solutions-program/blob/fac8e69d7781d86fa3d1e84b4f9b8438d1952ef2/docs/contracts/storeport-v2/openapi.yaml#L193-L294) | SUPPORTABLE with modeled lines, or UNAVAILABLE, UNRESOLVED or REFUSED. A reply can include offers. Yard terms cover B01, E01, E07 and B08 as priced, included or off. | Store One maps those codes to sanding, extra tags, printed list and vacuuming. The wider service interview is proposed. |
| [Acceptance and receipt](https://github.com/GeorgePlattDemo/3d-solutions-program/blob/fac8e69d7781d86fa3d1e84b4f9b8438d1952ef2/docs/contracts/storeport-v2/openapi.yaml#L296-L378) | Bind package, offer, approval revision, expiry preview and consent. Exact replay retrieves the same receipt. Lookup alone cannot reserve. | A business refusal may arrive over HTTP 200. A transport failure supplies no supplier answer. A receipt cannot authorize cutting. |

The [Store One walkthrough](https://github.com/GeorgePlattDemo/store-one/blob/b90b1cf6369a3974923d35974d0ba6e0a2aed97e/21-interoperability/README.md) demonstrates local policy and simulated job handling. The [User-1 wood-budget path](https://github.com/GeorgePlattDemo/user-1/blob/be9339d03563a09b2feb6ca5eef36523e06c106c/D1.3.md) has its own partial-offer and decision records. Do not send its PARTIAL_OFFER status as a StorePort 2.1.0 answer. Preserve distinct provider receipts. No common endpoint here promises atomic reservations across suppliers, a carrier booking, a deck inspection record or an agent’s candidate history.

For an initial second supplier, connect an independently identified and configured node to the existing Program checks using the existing brace specimen. For the deck, first obtain a Program-approved representation and conformance case for the complete multipart requirement, selectable operation responsibility, exceptions and revision binding. That is the smallest missing contract step. It must reject a dropped part or changed responsibility. It still needs a supplier evaluator and fulfillment evidence. Encoding the deck as free text would defeat the check.

## Reproduce the existing digital reference

The following are the observed local results reported in the 27 December 2026 owner review at the source revisions linked above, not tests of a Store Two application. The examples remain modeled and `physicalRelease` remains `false`.

| Check | Observed result |
|---|---|
| [Program conformance](https://github.com/GeorgePlattDemo/3d-solutions-program/blob/fac8e69d7781d86fa3d1e84b4f9b8438d1952ef2/tools/storeport.py#L81-L142) with Store One | Pinned checks and adverse cases passed. Two isolated fixtures returned $14.31 and $13.81 for the same brace request. E01 was included in the second yard’s policy. Altered terms failed, lookup created no job, and replay preserved the one modeled reservation in the accepting fixture. Neither fixture is Store Two. |
| [User-1 HTTP proof](https://github.com/GeorgePlattDemo/user-1/blob/be9339d03563a09b2feb6ca5eef36523e06c106c/05-verification/integration/wood-http.mjs) | Six modeled receipts matched separate Store CLI replays apart from evaluation timestamps. The 16- and 18-inch brace budgets were $10.85 and $10.87. Both alcove elevations returned $411.92. Cherry machining was refused. The $10.06 cut-only offer required explicit customer responsibility for both spots. Stopping the supplier produced HTTP 502 UNRESOLVED with no recorded answer. |
| [Registration](https://github.com/GeorgePlattDemo/store-one/blob/b90b1cf6369a3974923d35974d0ba6e0a2aed97e/20-runtime/tests/capability-registration.test.mjs) | Five tests passed, including removal of the registered operation. |
| [Yard integration](https://github.com/GeorgePlattDemo/store-one/blob/b90b1cf6369a3974923d35974d0ba6e0a2aed97e/38-integration/yard.test.mjs) and [System bridge](https://github.com/GeorgePlattDemo/store-one/blob/b90b1cf6369a3974923d35974d0ba6e0a2aed97e/38-integration/system-bridge.test.mjs) | Twelve yard tests passed. The separate System bridge passed with the System checkout and its locked dependencies present. |

To replay in disposable sibling checkouts at the linked revisions, use Node 24, the [Program validation dependencies](https://github.com/GeorgePlattDemo/3d-solutions-program/blob/fac8e69d7781d86fa3d1e84b4f9b8438d1952ef2/.github/workflows/program-check.yml) and the dependencies locked by System. Use a fresh output directory for the wood artifact.

```sh
python3 3d-solutions-program/tools/check_program.py
python3 3d-solutions-program/tools/storeport.py --store store-one
node store-one/20-runtime/scripts/build-wood.mjs wood-artifact
node user-1/05-verification/integration/wood-http.mjs wood-artifact
node --test store-one/20-runtime/tests/capability-registration.test.mjs
(cd store-one && SYSTEM_ROOT="$PWD/../new-system" node --test 38-integration/*.test.mjs)
```

These checks concern the narrow existing digital chain, not deck-level fulfillment, supplier commissioning or physical release.

Automation doesn't inherit authority from competence. It earns permission to proceed through verification.

[Return to Store Two](README.md)

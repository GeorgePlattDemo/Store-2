# Store-2 Agent Doctrine

## Two agents, two authorities, one confirmed requirement

The homeowner helper and the store agent possess different information, represent different authorities, and solve opposite sides of the same problem.

- The homeowner helper helps the owner clarify and confirm a requirement. It does not know the yard’s stock, crew calendar, or margin.
- The store agent is the yard’s intelligent interface to customer-defined demand. It knows the yard’s declared capabilities, inventory, labor constraints, and refusal history. It does not own the requirement and cannot confirm a fact for the owner.

Both act on the same confirmed definition. Neither may rewrite it. The store agent is not a second homeowner helper, and it is not only a post-refusal recovery tool.

## What the store agent does for the yard

A useful store agent operates before a refusal as well as after one. Under permissions the yard owner has granted, it can:

- Interpret an incoming definition against the yard’s declared stock, operations, and constraints, and surface what is already supportable.
- Identify the specific missing fact or unsupported element that would prevent evaluation, so the yard can ask for it once instead of refusing a package that is almost complete.
- Find feasible stock or processing alternatives that stay inside the confirmed definition (different length already on hand, a cut from longer stock, a transfer from another permitted yard) and attach them as attributable options.
- Recognize when a request requires a provider or service the yard does not offer, and return that boundary clearly rather than a generic refusal.
- Explain, in the yard’s own terms, why a particular operation is unsupported.
- Aggregate recurring unmet demand—the same shortfall or the same unsupported operation appearing across unrelated jobs—so the yard can see which capabilities are being requested often enough to investigate.
- Help the yard judge whether adding a capability would earn its keep, using the count, the constraints, and the yard’s own cost data. The agent does not turn a speculative capability into a current offer.

These are ordinary commercial judgments a yard already makes. The agent makes the relevant yard-side information available at the moment a customer-defined requirement arrives, instead of after the job has stalled or disappeared.

## Refusals as demand evidence

A yard’s refusals are potentially valuable demand evidence. If customers repeatedly request work that falls just outside registered capability, the yard can investigate whether adding that capability would be worthwhile. That record is derived only from what the owner allowed the store to see and from the yard’s own responses. It connects directly to the question of whether better-defined demand can make additional local work viable.

The agent surfaces the pattern. The yard decides. Speculative capability is never presented as a current offer.

## Examples that stay inside the rules

- **Quantity shortfall.** A job needs 40 boards; the yard has 38. The agent requests the missing two from another permitted yard and returns an adjusted, attributable offer or a still-refused outcome. The yard also sees that the 38 boards are slow-moving stock.
- **Out-of-envelope operation.** Specialty hinge routing is first unsupported. The agent can propose a manual step for formal acceptance on that revision. If the same request arrives repeatedly, the count is evidence the yard can use when it next reviews the envelope. The agent does not expand the envelope.
- **Labor and schedule.** The agent checks the crew calendar and setup cost before a timeline is offered, so the yard does not promise work it cannot schedule or that loses money at the requested quantity.
- **Repair versus replacement.** Both paths are presented when both are inside the yard’s registered operations; the repair path is marked conditional on inspection.

In every case the agent does not rewrite the requirement, does not silently substitute, does not accept on the owner’s behalf, and does not authorize physical work. `physicalRelease` remains false.

## Permissions, not autonomy

The yard owner grants specific, revocable permissions: read a disclosed package, query other participating yards for transferable stock that meets the confirmed constraints, propose a manual operation for single-revision acceptance, and attach alternatives to a response. The agent has no permission to confirm facts, alter the owner’s requirement, expand the registered envelope, move money, or authorize physical work.

A single store agent is sufficient. Nothing in this doctrine requires a second store agent or a swarm.

## Relation to existing doctrine

The store agent applies rules already present:

- Demand as architecture: customer-defined demand can be examined before it is an order.
- Refusal as an attributable outcome, not a silent default.
- Unknown stays unknown; no silent substitution.
- An answer belongs to one revision.
- The owner retains the requirement; the supplier retains its offer.
- Repeated unmet demand is evidence for the yard, not an automatic change to capability.

Store-2 does not create a second pricing engine or a second source of project meaning. It gives the yard an intelligent interface to the customer-defined demand that arrives, so the yard can respond with what it can actually do, explain what it cannot, and see which refusals are worth investigating.

That is the reason Store-2 exists.

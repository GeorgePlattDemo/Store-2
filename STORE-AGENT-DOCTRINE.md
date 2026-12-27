# Store-2 Agent Doctrine

## Reason for being

Store One returns an attributable refusal when it cannot meet a confirmed definition from its own stock and registered operations. That refusal is correct. It is also where many jobs stall.

Store-2 exists so that a refusal need not be the end of the same requirement. An agent operating under permissions the yard owner has already granted may attempt a reconciliation that stays inside the original confirmed definition: can this “no” become a “yes” by drawing on another independent yard’s stock or capacity, at an adjusted price and timeline that remain visible and attributable?

## Five ways the agent keeps work moving

1. **Quantity shortfall (transfer)**  
   A job needs 40 boards. The yard has 38. The agent, if permitted, requests the missing two from another participating yard and returns a single attributable offer with the adjusted price and timeline, or a still-refused outcome.

2. **Out-of-envelope operation (formal acceptance of a manual step)**  
   A definition requires hinge routing for specialty hinges that are not in the yard’s registered envelope. The first answer is REFUSED. The agent proposes a manual operation, the yard formally accepts that operation for this revision, and the offer is re-issued. When the same request arrives ten times in a week, the recorded pattern is evidence the yard can use to decide whether the operation should be brought inside the standard envelope.

3. **Lead-time collision**  
   Two required operations cannot be scheduled without overlapping a constraint the owner has already stated. The agent returns the conflict and one or more reordered sequences that still satisfy the confirmed definition, each with its own timeline and price effect.

4. **Partial repair versus full replacement**  
   A component can be repaired within the yard’s registered operations or replaced with new stock. The agent presents both paths, with the repair path clearly marked as conditional on inspection, so the owner can choose without the job stalling on an all-or-nothing refusal.

5. **Repeated refusal of the same missing capability**  
   The same unsupported operation is refused across multiple unrelated jobs. The agent aggregates the count and the stated constraints (without unrelated home data) and surfaces the pattern to the yard: this is demand that arrived and could not be met. The yard decides whether to add the capability; the agent does not expand the envelope on its own.

In every case the agent does not rewrite the requirement, does not silently substitute, and does not accept on the owner’s behalf. Each alternative remains an offer the yard is prepared to evaluate. `physicalRelease` remains false.

## The reconciliation function

A job needs 40 boards of a stated species, grade and length. Store-2 has 38. Under Store One rules the answer is REFUSED. Under Store-2 rules the agent may, if the yard owner has permitted it:

1. Identify the shortfall against the confirmed definition (quantity, length, grade, or operation).
2. Request, from one or more other independent yards that have also granted the necessary permission, whether the missing quantity can be transferred or supplied.
3. If a transfer is available, compose a single offer that states the adjusted total, the split fulfillment, the revised timeline, and the identity of each contributing yard.
4. Return that offer, or a still-refused outcome if no in-bounds path exists.

The agent does not rewrite the requirement. It does not silently substitute species, grade, or dimensions. It does not accept the offer on the owner’s behalf. The owner still confirms. Each yard still owns its own stock and its own price. `physicalRelease` remains false.

## Permissions, not autonomy

The yard owner grants the agent specific, revocable permissions:

- Permission to read the shortfall in a refused package.
- Permission to query other participating yards for transferable stock that satisfies the confirmed constraints.
- Permission to propose a manual operation for formal yard acceptance on a single revision.
- Permission to attach an alternative offer to the refusal.
- No permission to confirm facts, alter the owner’s requirement, expand the registered envelope, move money, issue permits, or authorize physical work.

These are ordinary delegations a yard owner can give a trusted employee or a software agent. They are not a new form of authority.

## What the agent captures

Every reconciliation attempt is recorded against the refusal that triggered it: what was short, what was requested from others, what was offered, and what the owner ultimately chose. The store sees the demand it could not meet alone. Over time that record shows which lengths, grades, operations, or combinations are repeatedly requested and repeatedly refused—the questions the yard had not thought to ask because the jobs never reached an order.

The insight belongs to the store because it is derived from the store’s own refusals and the permissions it granted. Unrelated home data is never received.

## Relation to existing doctrine

This function applies rules already present in the Program and the frozen Review package:

- Demand as architecture: an incomplete or partially met need can still be examined before it becomes an order.
- Refusal as an attributable outcome, not a silent default.
- Unknown stays unknown; no silent substitution.
- An answer belongs to one revision; a transfer or a newly accepted manual operation changes the offer and must be re-evaluated.
- The owner retains the requirement; suppliers retain their offers.
- A repeated refusal is evidence, not an automatic expansion of the envelope.

Store-2 does not create a second pricing engine or a second source of project meaning. It adds permitted steps after a refusal: an attempt, under yard-owner permission, to keep the same definition in bounds—by transfer, by formal acceptance of a manual step, or by surfacing the pattern so the yard can decide whether the envelope should grow.

That is the reason Store-2 exists.

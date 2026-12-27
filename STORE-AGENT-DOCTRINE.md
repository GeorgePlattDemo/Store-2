# Store-2 Agent Doctrine

## Reason for being

Store One returns an attributable refusal when it cannot meet a confirmed definition from its own stock and registered operations. That refusal is correct. It is also where many jobs stall.

Store-2 exists so that a refusal need not be the end of the same requirement. An agent operating under permissions the yard owner has already granted may attempt a reconciliation that stays inside the original confirmed definition: can this “no” become a “yes” by drawing on another independent yard’s stock or capacity, at an adjusted price and timeline that remain visible and attributable?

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
- Permission to attach an alternative offer to the refusal.
- No permission to confirm facts, alter the owner’s requirement, move money, issue permits, or authorize physical work.

These are ordinary delegations a yard owner can give a trusted employee or a software agent. They are not a new form of authority.

## What the agent captures

Every reconciliation attempt is recorded against the refusal that triggered it: what was short, what was requested from others, what was offered, and what the owner ultimately chose. The store sees the demand it could not meet alone. Over time that record shows which lengths, grades, or combinations are repeatedly requested and repeatedly refused—the questions the yard had not thought to ask because the jobs never reached an order.

The insight belongs to the store because it is derived from the store’s own refusals and the permissions it granted. Unrelated home data is never received.

## Relation to existing doctrine

This function applies rules already present in the Program and the frozen Review package:

- Demand as architecture: an incomplete or partially met need can still be examined before it becomes an order.
- Refusal as an attributable outcome, not a silent default.
- Unknown stays unknown; no silent substitution.
- An answer belongs to one revision; a transfer changes the offer and must be re-evaluated.
- The owner retains the requirement; suppliers retain their offers.

Store-2 does not create a second pricing engine or a second source of project meaning. It adds one permitted step after a refusal: an attempt, under yard-owner permission, to keep the same definition in bounds by coordinating with another independent yard.

That is the reason Store-2 exists.

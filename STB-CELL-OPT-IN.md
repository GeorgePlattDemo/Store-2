# The optional STB cell

The first decision is whether to sell a service. The equipment decision comes after the yard knows what customers request, what it can already supply and what the missing work might be worth.

## A. Connect with what exists

Retain the inventory system, point of sale, staff, saws, suppliers, pricing and operating authority. Begin with stock and pickup if that is the only reliable commitment. A professional yard can participate without buying an STB machine.

## B. Describe existing work precisely

A unit saw may cut a bunk to length. A shop may cut individual parts and verify a reference end. A partner may machine a stair component. Record each separately by site and provider. Verify eligible material, dimensions, workholding, tooling, tolerances, exclusions, inspection, revision and availability. A third party returns its own scope, terms and receipt. The customer controls onward disclosure. A shop name in a directory supplies no evidence of capacity.

## C. Count the work that did not move

With permission, group distinct requests by missing operation, material, size, tolerance, location and time window. Separate retries, unavailable stock, schedule conflicts, declined prices and technical refusals. Ten inquiries for a hinge cup could be one person revising a door ten times. Establish unique jobs and willingness to pay before valuing the opportunity. Seek a partner quote before estimating new capital.

## D. Add the capability that fits

The [D-001 engineering review](https://github.com/GeorgePlattDemo/scan-to-build-review/blob/a6808c434e3b57e4678ac8ab7c36614c8bc7e807/docs/D001_Project1_Review.md) and [machine kinematics](https://github.com/GeorgePlattDemo/scan-to-build-review/blob/a6808c434e3b57e4678ac8ab7c36614c8bc7e807/docs/MACHINE_FUNCTION_KINEMATIC_ONTOLOGY.md#L331-L369) explain two material paths. The [issued-claims mapping](https://github.com/GeorgePlattDemo/scan-to-build-review/blob/a6808c434e3b57e4678ac8ab7c36614c8bc7e807/docs/ISSUED_CLAIMS_TO_APPLIED_ARCHITECTURE.md) connects them to [US 9,720,401 B2](https://github.com/GeorgePlattDemo/store-zero/blob/4f703083df9b7e427d9c19a7e15e4817fc536f2d/docs/patents/US9720401B2.pdf) and [US 10,768,609 B2](https://github.com/GeorgePlattDemo/store-zero/blob/4f703083df9b7e427d9c19a7e15e4817fc536f2d/docs/patents/US10768609B2.pdf). [System’s examples](https://github.com/GeorgePlattDemo/new-system/blob/fb41d9dce321ccd43c21de9cdb594b65f8904ccd/README.md#L20-L32) and [Store Zero’s engineering record](https://github.com/GeorgePlattDemo/store-zero/blob/4f703083df9b7e427d9c19a7e15e4817fc536f2d/STORE-ZERO-MASTER.md) show the narrower software application.

For dimensional stock, the base and fence establish references. Controlled movement locates the workpiece relative to the tooling. The definition governs workpiece position, tool position and operation sequence. A bounded crosscut, face miter or spot must pass the applicable material, tool, reach and retained-control checks. A spot does not establish a finished hole.

For sheet stock, separate the parent sheet from the reachable working field. The [Store Zero model](https://github.com/GeorgePlattDemo/store-zero/blob/4f703083df9b7e427d9c19a7e15e4817fc536f2d/STORE-ZERO-MASTER.md#L540) distinguishes a 96 × 48 inch parent from a 48 × 36 inch router field. A routed opening can require retaining tabs and a later separation step. [The playhouse request](https://github.com/GeorgePlattDemo/store-zero/blob/4f703083df9b7e427d9c19a7e15e4817fc536f2d/contracts/examples/requests/sheet-package.playhouse.json) provides a sheet example. A sheet router adds no presumed stair-stringer capability.

A yard could evaluate a dimensional cell, a sheet cell or both. A mixed project would retain common part identities across the two paths and reunite them at inspection and packing. The intended saving is the repeated specialist work of translating a supported drawing into local setup and programming. Qualification, tool changes, loading, control of the material and inspection remain real work.

## E. Keep the approvals separate

| Decision | Evidence needed |
|---|---|
| Design | Engineering description, limits, assumptions and unresolved hazards |
| Registration | Identified capability revision, bounded operation and positive and negative software cases |
| Commissioning | Site-specific installation and documented verification by responsible qualified personnel |
| Operating authority | Current authorization for the equipment, personnel, safeguards and conditions |
| Physical release | Separate job-specific authority covering the actual material, current setup, checks and applicable holds |

The last three decisions cannot be inferred from the first two. No software in this review grants physical release. Withdrawing a capability stops new offers for that operation. Preserve earlier commitments, place affected work on hold and obtain an authorized disposition.

## F. Ask again with the same requirement

Hold the deck outcome and authorized alternatives fixed. With stock only, return A. With verified straight cutting, offer only eligible blanks and name the rest as field work. With an additional verified operation, evaluate the newly eligible group and reprice the whole allocation. Withdraw it and repeat the inquiry. The extra operation must disappear or be explicitly refused. Preserve the original requirement and earlier receipts. A separately requested change to the work split requires renewed consent. This deck sequence is a proposed test.

A narrower test already runs. [Store One’s registration test](https://github.com/GeorgePlattDemo/store-one/blob/b90b1cf6369a3974923d35974d0ba6e0a2aed97e/20-runtime/tests/capability-registration.test.mjs) keeps a fictional job fixed. The unregistered longitudinal profile is refused. Registering the bounded far-edge profile permits a modeled answer. Disabling it restores refusal. The test also rejects wider and physical declarations. This establishes the reversibility of one digital capability.

The [first-build engineering exhibit](https://github.com/GeorgePlattDemo/scan-to-build-review/blob/3002c08ed29cb5a2c35906905d114ba970c3e278/docs/D001-H/README.md) links those decisions to the proposed saw reach, feed spacing and open clearance questions. Use permissioned demand to challenge the need for each station. A registration test cannot establish physical readiness.

## G. Decide whether it earns its space

Compare the next-best alternative at the same service level. Estimate eligible jobs per month × conversion × contribution per completed job, limited by available shop and handling hours. Subtract incremental fixed costs. Include tooling, inspection, training, downtime, maintenance, floor space, utilities, financing and lost alternative work. Compare slow months and peak months separately.

For a cash payback test, remove allocated ownership recovery from job costs before charging the investment. Deduct actual recurring cash costs once. Divide installed cash investment by positive annual incremental cash flow for simple payback. With zero or negative flow there is no finite payback on those assumptions. Stress-test lower demand, longer setup, higher reject rates and outsourced pricing. If referral wins, retain the referral.

[Return to Store Two](README.md)

# ARIS Prototype 1 engineering plan

## Proposed P1 objective

Demonstrate that ARIS can preserve the selected thin Augma-inspired form while delivering one dependable spatial-computing experience. P1 should test the wearable, display, interaction, and AI loop together. It is not a full operating system, a consumer-ready device, or a neural-interface prototype.

**Assumption to confirm:** P1 is an engineering demonstrator for controlled indoor use. Outdoor use, all-day battery life, production-grade comfort, and a broad app ecosystem are later milestones unless the team sets different requirements.

## P1 demonstration loop

1. The wearer looks toward a known object or location.
2. ARIS provides a small spatial cue or card without obscuring the scene.
3. The wearer asks a follow-up or dismisses the information using the chosen input.
4. The AI responds in context and indicates uncertainty when recognition is not reliable.

## Engineering workstreams

| Workstream | P1 output | Key dependency |
|---|---|---|
| Product requirements | Measurable wearer and use-case requirements | Confirm P1 scenario and wearer profile |
| Mechanical/industrial design | Original ARIS CAD, fit mockup, mass and balance estimate | Form dimensions and component envelopes |
| Display/optics | Bench-tested display path and overlay legibility | Optical engine choice, eye box, FOV target |
| Sensors and input | Head pose plus one reliable user input path | Camera/IMU/mic/control selection |
| Compute and power | Block diagram, power budget, thermal plan, prototype wiring | On-device versus companion compute decision |
| Interface software | Minimal spatial shell for the P1 scenario | Display API and coordinate system |
| AI experience | Context-to-response loop with visible uncertainty | Data flow, latency, privacy, model placement |
| Integration and evaluation | Wearable demo and recorded acceptance results | Completed component bench checks |

## Gate sequence

### Gate 0 — Freeze the P1 use case

- Pick one high-value scenario and define its start-to-finish task.
- Name the wearer, environment, duration, and success conditions.
- Decide whether the prototype is monocular or binocular and whether a companion compute pack is acceptable.

### Gate 1 — Validate the physical envelope

- Create original CAD that respects the Augma-like silhouette.
- Place mass, battery, compute, optics, sensors, and cable paths as envelopes before selecting exact parts.
- Build a non-electronic fit mockup; check pressure points, stability, service access, and safe sightlines.

### Gate 2 — Validate the optical path

- Bench-test eye box, usable FOV, brightness, focus, eyebox alignment, and visual occlusion.
- Verify that the selected text/card size is readable at the expected viewing distance.
- Record bright and dim environment behavior and the display-off fallback.

### Gate 3 — Validate interaction and sensing

- Select one primary input method and one fallback (for example, voice plus a physical control).
- Measure end-to-end response latency for the P1 scenario.
- Verify that sensing state is visible and can be paused or disabled.

### Gate 4 — Integrate and evaluate

- Run the P1 scenario repeatedly with several wearers.
- Record task completion, recognition errors, missed inputs, discomfort, occlusion, latency, temperature, and runtime.
- Fix the largest experience failure before adding features.

## Proposed acceptance criteria

Numbers remain **TBD** until the team chooses hardware and a use case.

- The prototype maintains the intended thin ARIS silhouette in its wearable configuration.
- The core scenario can be completed without holding a phone or exposing a debug interface.
- The primary interaction is discoverable; the fallback works if voice or recognition fails.
- Content stays legible and does not hide task-critical parts of the real scene.
- The wearer can tell when sensing is active and can stop it.
- A basic session finishes without thermal shutdown, unsafe pressure, or cable snagging.
- All measurements and failures are logged in the P1 test record.

## Current source constraint

The two Sketchfab Augma meshes are marked non-downloadable by the Sketchfab API and have no license identifier in the API response. Treat them as linked visual references; use original ARIS geometry unless the creators grant permission or publish download terms.

## Next deliverables

- [Requirements and decision log](requirements-and-decisions.md)
- [Work breakdown](work-breakdown.md)
- [BOM template](bom-template.csv)

# ARIS Prototype 1 engineering plan

[All 12 flowcharts](charts/README.md) · [Design archive](../../references/aris/README.md) · [Manufacturer diagrams](../../references/optics/figures/README.md) · [Project home](../../README.md)

| 01 · Angular mark | 02 · Curved mark | 03 · Launch artwork |
|---|---|---|
| [![ARIS logo study 1](../../references/aris/01.png)](../../references/aris/01.png) | [![ARIS logo study 2](../../references/aris/02.png)](../../references/aris/02.png) | [![ARIS logo study 3](../../references/aris/03.png)](../../references/aris/03.png) |

![Revision C side and rear views](../../references/aris/worn-c.png)

**Research stage.** These drawings show proposed system behaviour. No integrated hardware has been validated. Select any diagram for a larger view.

## Prototype visual guide

### Build and fit

| Prototype build sequence | Electronics and power |
|---|---|
| [![Prototype build sequence](charts/05-prototype-build-sequence.png)](charts/05-prototype-build-sequence.png) | [![Electronics and power](charts/01-electronics-and-power.png)](charts/01-electronics-and-power.png) |

| Passive cooling | Temperature control |
|---|---|
| [![Passive cooling](charts/06-passive-cooling.png)](charts/06-passive-cooling.png) | [![Temperature control](charts/07-temperature-control.png)](charts/07-temperature-control.png) |

### Optical system

| Retinal display and interlock | Holographic optical path |
|---|---|
| [![Retinal display and interlock](charts/08-retinal-display-and-interlock.png)](charts/08-retinal-display-and-interlock.png) | [![Holographic optical path](charts/09-holographic-optical-path.png)](charts/09-holographic-optical-path.png) |

### Wearer experience

| Object recognition | Selective AI cues |
|---|---|
| [![Object recognition](charts/04-object-recognition.png)](charts/04-object-recognition.png) | [![Selective AI cues](charts/10-selective-ai-cues.png)](charts/10-selective-ai-cues.png) |

| Object tracking | Related study |
|---|---|
| [![Object tracking](charts/11-object-tracking.png)](charts/11-object-tracking.png) | [![Ear loop](../../research/ear-loop.svg)](../../research/ear-eeg.md) |

### Platform and future research

| ARIS OS concept | Development roadmap |
|---|---|
| [![ARIS OS concept](charts/02-aris-os-concept.png)](charts/02-aris-os-concept.png) | [![Development roadmap](charts/03-development-roadmap.png)](charts/03-development-roadmap.png) |

| Ear EEG research | Related study |
|---|---|
| [![Ear EEG research](charts/12-ear-eeg-research.png)](charts/12-ear-eeg-research.png) | [![Ear loop](../../research/ear-loop.svg)](../../research/ear-eeg.md) |

## Mechanical and optical drawings

### Fit and volume

![Fit and volume · comparison](comparison.svg)

![Fit and volume · retinal](retinal.svg)

### Optical geometry

![Optical geometry · paths](paths.svg)

![Optical geometry · surfaces](surfaces.svg)

### Light delivery

![Light delivery · guided](guided.svg)

![Light delivery · hoe-sizes](hoe-sizes.svg)

### Sightline and position

![Sightline and position · open-view](open-view.svg)

![Sightline and position · top](../../references/aris/top.svg)

[Right-side fit](comfort.md) · [Dimensions](dimensions.md) · [Guide optics](guided.md) · [Battery scenarios](retinal.md) · [Offline cue demo](cue-demo.html) · [Geometry explorer](explorer.html)

---

[Visual component guide](components.md) · [Research journal](../../research/journal.md)

## Proposed P1 objective

Demonstrate that ARIS can preserve the selected thin Augma-inspired form while delivering one dependable spatial-computing experience. P1 should test the wearable, display, interaction, and AI loop together. It is not a full operating system, a consumer-ready device, or a neural-interface prototype.

**Assumption to confirm:** P1 is an engineering demonstrator for controlled indoor use. Outdoor use, all-day battery life, production-grade comfort, and a broad app ecosystem are later milestones unless the team sets different requirements.

## Confirmed product constraints

- [Single-ear mounting](../../research/single-ear-design.md) with no opposite support. Compare balance and arm drift on an unpowered mockup at Gate 1.

- Monocular display.
- Direct retinal image projection is the intended optical direction.
- Compute runs inside the ARIS device; the core demo must not depend on a phone, PC, or cloud service at runtime.
- Privacy is a primary system requirement, not a later software feature.
- Internals are divided into modules for development and service while the external Augma-inspired ARIS form is preserved.

See the [system architecture](system-architecture.md), [privacy model](privacy-model.md), and [current technology landscape](../../research/current-technology.md).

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
| Compute and power | Block diagram, power budget, thermal plan, prototype wiring | Onboard SoC/module selection and measured load |
| Interface software | Minimal spatial shell for the P1 scenario | Display API and coordinate system |
| AI experience | Context-to-response loop with visible uncertainty | Data flow, latency, privacy, model placement |
| Integration and evaluation | Wearable demo and recorded acceptance results | Completed component bench checks |

## Gate sequence

### Gate 0 — Freeze the P1 use case

- Pick one high-value scenario and define its start-to-finish task.
- Name the wearer, environment, duration, and success conditions.
- Keep the confirmed monocular/onboard-compute constraints in the interface definition. External lab instruments may characterize optics on the bench, but are not runtime compute.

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

## Current technical constraint

Direct retinal projection has been demonstrated and has product references, but current references do not establish a drop-in, full-color optical engine that fits the ARIS form with the complete compute and battery onboard. A 2026 TDK meta-optic demonstration is monochrome today; TDK says full-color and mass production are future development goals. The P1 critical path is therefore optical-engine access, alignment/eye-box behavior, safety evidence, and the mass/thermal budget for onboard compute.

## Next deliverables

- [Requirements and decision log](requirements-and-decisions.md)
- [Work breakdown](work-breakdown.md)
- [BOM template](bom-template.csv)
- [Mass budget template](mass-budget.csv)
- [System architecture](system-architecture.md)
- [Privacy model](privacy-model.md)

[C1 and C2 sizing, stiffness and component envelopes](dimensions.md)

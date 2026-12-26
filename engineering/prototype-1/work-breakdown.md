# Prototype 1 work breakdown

Prioritize in dependency order. Estimates and owners remain open until the P1 scenario and component choices are agreed.

## 0. Requirements and architecture

- [ ] Choose the single P1 scenario and user journey.
- [ ] Set initial mass, runtime, FOV, latency, and environment targets.
- [ ] Carry the confirmed monocular direct-retinal and onboard-compute constraints into the interface definition.
- [ ] Produce system block diagram and interface boundary list.

## 1. Wearable/mechanical

- [ ] Compare [two single-ear layouts](../../research/single-ear-design.md#first-mechanical-comparison) at equal mass. Record arm drift and repeatability before fixing board positions.

- [ ] Build original CAD envelope based on the ARIS silhouette and measured components.
- [ ] Make a non-electronic fit mockup.
- [ ] Record balance, contact points, adjustment range, cable routing, and service access.
- [ ] Review emergency removal and unobstructed vision.

## 2. Optics/display

- [ ] Compare candidate display engines against the fit envelope.
- [ ] Build a bench rig before mounting in the shell.
- [ ] Measure eye box, FOV, brightness, focus, alignment, text readability, and occlusion.
- [ ] Record display-off behavior and optical safety constraints from the component vendor.

## 3. Sensing and input

- [ ] Choose the minimum sensor set for the P1 scenario.
- [ ] Choose one primary input and one fallback.
- [ ] Define active-sensing indicator, pause, and stop controls.
- [ ] Validate head pose and scene anchoring in the P1 environment.

## 4. Compute, power, and thermal

- [ ] Estimate peak and average power for display, sensors, compute, and audio.
- [ ] Compare onboard compute modules and board placements against the frame, thermal, and mass budgets.
- [ ] Estimate battery volume and runtime; identify charging/service approach.
- [ ] Measure surface temperature under representative sessions.

## 5. Interface and AI

- [ ] Implement the minimal persistent status layer and one contextual card.
- [ ] Implement one anchored cue for the selected scenario.
- [ ] Connect input, context recognition, response, correction, and dismiss paths.
- [ ] Show uncertainty and provide a safe fallback when recognition is weak.
- [ ] Record latency and failure cases.

## 6. Integration and review

- [ ] Assemble the prototype and run the full scenario with several wearers.
- [ ] Log comfort, task completion, latency, errors, occlusion, runtime, and temperature.
- [ ] Rank issues by impact and fix the top experience failures.
- [ ] Publish an updated P1 test record and decision log before starting P2.

# Prototype 1 system architecture

## Architecture objective

Separate the internal engineering into testable assemblies while retaining the confirmed external Augma-inspired ARIS form. All runtime compute belongs inside the wearable. During bench characterization, external lab instruments may be used to measure or drive a component; they are not part of the P1 runtime architecture.

## Physical module boundaries

| Module | Contents | Main interfaces | P1 proof |
|---|---|---|---|
| M1 — Monocular optical engine | RGB light source, MEMS scanner, collimation/relay optics, retinal projector, aperture/alignment adjustments | Video/scan drive, low-voltage power, thermal path, alignment datum | Stable image at the intended eye position; eye-box/alignment behavior recorded |
| M2 — Retinal safety and alignment | Eye/pupil alignment sensing if required, scan-fault monitor, beam blanking/shutter path, hardware enable | Optical-engine interlock, sensor data, hard power/enable | Fault and misalignment disable behavior documented with vendor safety evidence |
| M3 — Compute core | SoC/NPU, RAM, storage, secure boot, local OS/runtime | Display driver, sensor buses, power, thermal spreader | Local UI and selected AI task operate without a phone/cloud |
| M4 — Perception sensors | World-facing camera, IMU/head pose, ambient light; eye tracking only where required by the optical engine | CSI/I2C/SPI/USB as selected; clock sync | P1 scenario inputs collected only when the feature is active |
| M5 — Power system | Battery cells, fuel gauge, protection/BMS, charging, voltage rails | Battery connector, thermal sensors, enable control | Runtime and peak power measured under the full demo loop |
| M6 — Frame, thermal and interconnect | Original shell/CAD, internal spine, heat spreader, flex/board connectors, service points | Mechanical datums, thermal interfaces, flexes, fasteners | Fit, mass distribution, temperature, and serviceability reviewed |
| M7 — Interaction I/O | Microphone, speaker/audio path if selected, physical control, status indicator | Audio bus, GPIO, privacy controller | User can invoke/dismiss the P1 action and see sensing state |
| M8 — Privacy/security control | Physical sensor/compute enable, indicator logic, encryption keys, data-retention service | Hardware kill signals, secure boot, UI state | Sensor state is truthful; local data is minimized and deletable |

Module boundaries are conceptual until a retinal-engine vendor provides an interface-control document. Do not finalize board shapes or flex routing from Sketchfab geometry.

## Functional data path

`camera / IMU / input → on-device perception → context and confidence → local AI response → spatial compositor → retinal display`

The power and privacy controller gates the sensor and optical paths. Network interfaces are disabled for the core P1 demo unless the team explicitly defines a user-initiated, privacy-reviewed feature that needs them.

## Onboard-compute packaging strategy

P1-R13 confines every wearable module to one side. Use the ear loop as the mechanical reference for M1 alignment. Compare M3 and M5 positions near and behind that ear using the [balance procedure](../../research/single-ear-design.md). Reserve space for M8 controls within reach on the same side.

- Place the display engine and alignment-sensitive optics near the monocular output path.
- Place compute and power-management boards in serviceable subassemblies distributed along the allowed frame volume; use the internal spine as a heat spreader only after material and temperature tests.
- Place battery mass where it balances the projector and compute without changing the external silhouette. Keep the total mass budget open until component envelopes exist.
- Partition by replaceable boards/flexes where possible: optical engine, compute, sensor, and power boards should be independently bench-testable.
- Use flex interconnect only after stack-up, bend radius, EMI, and service access are checked.
- If a complete SoC board cannot fit P1, reduce the P1 AI workload before violating the onboard-compute decision.

## Software partitions

1. Secure boot, device identity, and update/rollback.
2. Sensor and hardware-control services with explicit privacy state.
3. Spatial tracking and coordinate/anchor service.
4. Minimal compositor and monocular UI runtime.
5. Local AI/perception service with confidence output and bounded memory.
6. P1 scenario application.
7. Local diagnostics that contain no bystander imagery or raw audio by default.

## Critical path and order

1. Get a direct-retinal engine’s current interface, availability, safety documents, and alignment requirements.
2. Bench characterize the engine with a simple text/icon renderer before building the shell.
3. Confirm the compute module can drive the engine and local scenario within a measured power/thermal budget.
4. Build original ARIS CAD around measured modules, keeping the Augma silhouette and service access.
5. Integrate sensor and privacy-control hardware.
6. Run the P1 scenario and update mass, thermal, alignment, latency, and privacy results.

## Unresolved engineering decisions

- Exact retinal engine and whether it is monochrome for the first integrated unit.
- Eye/pupil tracking mechanism and how wide a practical alignment window must be.
- Optical resolution, field of view, brightness, eye relief, and prescription support targets.
- SoC module/development kit and display-driver path.
- Battery chemistry, capacity, placement, and charge strategy.
- Input and audio hardware.
- Shell material and heat-spreading approach.
- P1 scenario, test population, and numerical acceptance thresholds.

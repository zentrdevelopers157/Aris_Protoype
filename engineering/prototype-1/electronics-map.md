# ARIS P1 electronics map

This map describes what each electronic group does and how the groups connect. It is an architecture guide, not a selected bill of materials. Exact parts depend first on the display-engine interface and the chosen P1 scenario.

## Functional blocks

| Block | Parts / role | Inputs and outputs | P1 principle |
|---|---|---|---|
| E1 — Retinal display engine | RGB source (or monochrome source for an early demonstrator), scanner, optical relay, engine driver | Video or pixel data + sync + power; projected image | The driver modulates/scans light according to image data. Use only an enclosed, documented engine; alignment and fault behavior are part of the subsystem. |
| E2 — Application processor | SoC/CPU/GPU/NPU and board | Camera/IMU/input data; display frames; local AI results | Runs the UI, perception, and AI locally. A P1 scenario should be deliberately small enough for the selected onboard module. |
| E3 — Working and persistent memory | RAM for active tasks; flash/eMMC/UFS for OS, app, model and approved settings | High-speed memory bus to SoC; encrypted storage interface | RAM is temporary working space; flash retains software and explicitly approved data. Do not store raw audio/video by default. |
| E4 — Sensor front end | Camera, IMU, ambient-light sensor; eye/pupil tracking only if the optical engine needs it | Camera CSI/USB; IMU and light over I2C/SPI; timestamps to SoC | Sensors turn the scene and head motion into digital measurements. Keep sensors off when the active feature does not need them. |
| E5 — Interaction | Physical button/touch surface, microphone and audio output if selected, gesture sensor if selected, status light | GPIO/touch/audio buses; user-action events to SoC | Begin with one primary input and one fallback. Gesture can use the world camera or a dedicated near-field sensor, but must be tested for false triggers and power. |
| E6 — Power | Battery, protection/BMS, charger, fuel gauge and DC/DC rails | Battery input; regulated rails and enable signals to boards | Battery power is protected and converted to each rail. Sequence high-risk optical output through a hardware enable/interlock, not only an app command. |
| E7 — Safety/privacy controller | Low-power MCU or hardware logic, sensor enables, indicator, watchdog/interlock | Physical switch + hardware state; gates sensor/laser enables; indicator output | Safety and privacy controls should work even if the main OS hangs. The outward indicator follows actual capture state. |
| E8 — Interconnect and timing | Flex cables, board connectors, clock/sync and grounding | Data, power, reset and synchronization | Keep display, camera and IMU timestamps aligned; select cable/connector after board placement, EMI and bend tests. |

## Basic data and power flow

```text
Camera / IMU / user input
          ↓
Sensor and input services → local perception / AI → compositor
                                                 ↓
                                      display-engine driver → retinal engine

Battery → protection / charger → regulated rails → compute, sensors, display
Physical privacy/safety control → gates sensor and optical enables + indicator
```

The SoC may not directly drive the retinal engine. First obtain the engine's interface-control document: accepted video format, driver board, control bus, voltage rails, startup order, thermal path, alignment constraints and fault response.

## Recommended P1 build order

1. Select one P1 scenario and define its minimum input and output.
2. Obtain a retinal-engine interface and safety packet; verify availability and vendor support.
3. Bench-test the engine with a simple static pattern and text renderer.
4. Select the compute module against the engine interface and local workload; run a power/thermal test with representative sensors and UI.
5. Add the minimum sensors and one primary input plus a fallback.
6. Add privacy/safety hardware gates and verify them independently of the UI.
7. Measure actual current, temperature and run time; then choose battery and frame placements.
8. Integrate via original ARIS CAD after actual module envelopes and heat paths are known.

## Selection worksheet

For each candidate, record exact part/revision, dimensions, mass, supply rails, peak/average power, data interface, SDK/driver status, thermal limits, operating temperature, availability, lifecycle, safety documents, and source/date. Leave estimates as TBD until a supplier document or bench measurement supports them.

## Privacy defaults

- Local inference for the core demo; networking off unless a user-started feature requires it.
- No continuous background capture or default persistence of raw camera/audio.
- Physical sensing disable and a hardware-truthful visible indicator.
- Secure boot and signed updates where supported; encrypted storage for any approved retained data.
- Logs default to numeric diagnostics, not images, speech or stable personal identifiers.

See the [system architecture](system-architecture.md), [privacy model](privacy-model.md), and [thermal management note](thermal-management.md).

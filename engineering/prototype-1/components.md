# Component selection for Prototype 1

![Proposed positions](../../references/aris/top.svg)

## What can progress together

```mermaid
flowchart TD
 A[Supplier optical drawing and fault evidence] --> B[Check pupil access and video interface]
 C[Unpowered ear loop] --> D[Measure drift with dummy weights]
 B --> E{Alignment tolerance met?}
 D --> E
 E -->|No| C
 E -->|Yes| F[Review mechanical integration]
 B --> G[Compute and local recognition bench]
 G --> H[Measure peak and average power]
 H --> I[Size cell and thermal spreader]
 I --> F
```

## Selection chart

| Group | First comparison | Evidence needed before selection |
|---|---|---|
| Display | [RETISSA and TDK research](../../research/current-technology.md) | Obtainable enclosed engine, optical path, pupil tolerance, driver, fault documentation and dimensions |
| Compute | AR1 and AR2 platform references | Demonstrate local inference and compatible output without a host. Measure watts and response time. |
| Storage | Module flash versus separate storage | Measure OS, model, update reserve and peak RAM separately. Exclude raw captures. |
| Gesture | Physical input baseline versus camera gesture | Compare missed actions, accidental triggers and capture time per task. |
| Sensors | Camera and IMU, optional alignment sensor | Check timestamps, field coverage and hardware capture indicator. |
| Battery | Two same-ear placements at equal mass | Compare drift, temperature and runtime. Estimate hours from usable Wh divided by average battery draw in W. |
| Privacy and safety | Independent sensor switch and optical interlock | Verify capture stops and the engine enters its documented safe state on faults. Require qualified optical review before human exposure. |

## Proposed heat path

```mermaid
flowchart LR
 A[Processor] --> B[Interface pad] --> C[Graphite or aluminum] --> D[Outer surface] --> E[Air]
 A -. monitor .-> F[Temperature control]
 F --> G[Reduce workload]
```

Keep the cell and skin contact points away from hot spots. Record measured values in the [mass and power sheet](mass-budget.csv) and candidate revisions in the [parts list](bom-template.csv). All selections remain open.

[Electronics](electronics-map.md) · [Thermal principles](thermal-management.md) · [Privacy](privacy-model.md) · [Decision log](requirements-and-decisions.md)

[Retinal engine sourcing and battery scenarios](retinal.md)

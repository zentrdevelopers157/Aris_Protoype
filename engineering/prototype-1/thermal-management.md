# ARIS P1 thermal management

## Short answer

There is no body material that makes heat disappear. Materials can conduct heat away from a hot chip, spread it over a larger area, store some heat temporarily, or slow its movement. The heat still has to leave the device, and the wearer must not become the heat sink.

For P1, use a **thermal stack**, not a single “cool” body material:

1. A thin thermal interface pad couples the processor package to a spreader.
2. A spreader moves heat away from the chip and distributes it across a larger non-skin-facing area.
3. A structural shell protects electronics and manages touch comfort; it is not assumed to cool a high-power processor by itself.
4. Firmware reduces power when temperature or workload rises.

## Material options

| Material | Useful property | ARIS use | Limitation / caution |
|---|---|---|---|
| Pyrolytic graphite sheet (PGS) | Very thin, light and flexible; high in-plane heat spreading. Panasonic describes it for compact processor and amplifier heat spreading. | Candidate internal spreader or flexible bridge from the compute board toward a larger frame area. | It is electrically conductive and strongly directional. Insulate/encapsulate it and follow its exact grade, bend and adhesive data. It spreads heat but does not remove it. |
| Aluminum | Conductive, lightweight and formable; practical for a small internal plate or structural spine. | Candidate chassis insert/heat spreader with a controlled path to a non-skin-facing area. | Conducts heat toward anything it touches, including skin. A bare aluminum outer temple could feel hot; assess contact temperatures and coatings. |
| Copper | Excellent local heat spreading and easy to use in small foils/plates. | Small contact plate near a chip if needed. | Higher mass; avoid using it as a large frame structure unless measurements justify it. |
| Aluminum nitride (AlN) ceramic | High thermal conductivity while electrically insulating; CeramTec lists 170 W/m·K for its AlN HP substrate. | Possible electronics substrate or electrical-isolation layer near a concentrated heat source. | Ceramic is not a practical whole wearable shell: brittle, custom fabrication and mounting constraints. It is a component-level option. |
| Polymer shell (e.g. PC/ABS or similar engineering resin) | Light, electrically insulating, comfortable to shape and finish. | Outer protective shell and skin-facing structure, with internal thermal parts kept separate. | Typically poor heat spreading. If the compute is enclosed without a path to a spreader, the shell can trap heat. Material grade and skin-contact finish still need validation. |
| Thermal interface material (TIM) | Fills microscopic gaps between chip and spreader, lowering contact resistance. | Thin pad/grease/film selected for package, gap and assembly. | Not a heat sink by itself. Must meet electrical isolation, compression, ageing and service requirements. |

Panasonic's PGS documentation describes a thin, flexible graphite heat-spreading sheet for space-constrained electronics; CeramTec documents AlN as a thermally conductive electrical-insulation substrate. These inform candidate materials, not a final ARIS selection. See [sources](../../research/sources.md).

## Suggested ARIS thermal layout

- Put compute and power conversion in a removable board module where a spreader can contact the board and extend along the **outer/top temple region**, subject to measured comfort and temperature.
- Keep the skin-facing surface and optical alignment region away from concentrated hot spots.
- Use PGS or a small aluminum spreader only after mapping heat flow; contain conductive graphite so it cannot short the electronics.
- Use the frame as a heat spreader only if testing confirms acceptable external contact temperatures across normal use and fault/workload cases.
- Avoid fans and vents in P1 unless measurements show passive cooling cannot meet the target; they add volume, noise, dust paths and power draw.
- Track processor power states, display duty cycle, camera rate and AI workload. Software power management is part of thermal design.

## Thermal principles in plain language

- **Conductivity** says how readily heat moves through a material. Higher conductivity helps move heat away from a chip, but may also move it toward the wearer.
- **Spreading** increases the area the heat occupies, lowering hot-spot intensity. It does not reduce total heat generated.
- **Thermal resistance** accumulates across the chip package, interface, spreader and shell. A poor interface or tiny contact patch can dominate even when the spreader material is excellent.
- **Thermal mass** delays temperature rise but cannot cool the device indefinitely. A small wearable eventually reaches a steady temperature.
- **Power control** lowers heat at its source. Throttling or reducing AI/sensor/display workload is often more effective than changing shell material alone.

## Bench test before shell design

Mount the selected compute board using the candidate interface and spreader. Run the actual P1 workload while logging board temperature, spreader temperature, skin-facing surface temperature, ambient temperature, power, workload and duration. Repeat with the display and sensors active. Compare measured results with each component's datasheet and have a qualified product safety engineer set the allowable wearer-contact limits for intended use. Do not infer wearer safety from a material datasheet alone.

## Open decisions

- SoC board peak/average power and package heat path.
- Frame material and skin-contact regions.
- Placement and area of the spreader; whether graphite sheet or aluminum is better after testing.
- TIM grade, thickness and assembly pressure.
- Intended session duration and environment.
- Measured wearer-contact thermal limits and test method.

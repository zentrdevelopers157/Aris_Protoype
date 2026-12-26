# ARIS | Can the tip deliver an image without glasses?

![Optical comparison](open-view.svg)

**Decision for P1.** Preserve a clear forward view. Investigate a small lower-field cue first. No reviewed source demonstrates a central, wide, world-locked overlay from the Revision C tip alone. A completely lensless engine remains unsupported. A sealed module could contain optical elements while leaving the face open.

## Read the evidence in order

1. [TDK 2022](../../references/optics/TDK-2022-FCLM.pdf) gives 10.8 × 5.5 × 2.6 mm. [CEATEC 2025, pp. 2–4](../../references/optics/TDK-2025-CEATEC.pdf) lists 10.8 × 5.5 × 2.7 mm and 0.38 g. Use the later table as a preliminary gauge. At 0.1604 cm³ it consumes 57% of the 0.280 cm³ tip by volume but exceeds the 5 mm width by 0.5 mm in straight mounting. The 2.62 g arithmetic remainder assumes no housing mass yet.
2. The same deck shows a QD Laser prototype with a MEMS scanner, mirror, actuator and optical unit. Its 1280 × 720, roughly 70° diagonal and at least 7 mm circular eye box describe that glasses demonstration. None is an ARIS specification.
3. [VISIRIUM p. 1](../../references/optics/QD-VISIRIUM.pdf) explains why the scanned light must reach the pupil. [The June agreement](https://www.tdk.com/en/news_center/press/20260601_02.html) covers joint development. [TDK's October demonstration](https://www.tdk.com/en/news_center/press/20261002_01.html) uses a lens-integrated monochrome mirror. A thin mirror still needs a place in the light path.

## Why the tip matters

Light from the scene passes directly to the eye. A scanner varies the direction and brightness of display light to form the digital image. In a glasses design a see-through reflector redirects the scanned bundle into the pupil. Removing that surface changes the incoming directions.

Trace a central viewing direction backwards from the pupil. It runs straight ahead, above the low arm. In clear air the last segment is straight. With only a small emitting window below the eye, available directions are limited by the window as seen from the pupil. Turning the window toward the pupil can improve access but cannot bend that last segment into the forward axis. Pupil tracking may help with motion. It cannot supply missing ray directions. Internal reflective optics could replace some lenses but still face the same exit geometry.

## An AI task that keeps the scene visible

A wearer asks which box contains a particular tool. Local vision reads the labels and estimates positions. The wearer hears “second box from the left” and sees a short lower-field arrow if available. The real boxes remain visible. A lower-field pointer is a directional cue. A label that sticks to a moving box requires additional evidence.

~~~mermaid
flowchart LR
 A[Explicit request] --> B[Local recognition]
 B --> C{Confident?}
 C -->|No| D[Ask for another look]
 C -->|Yes| E[Track object and head pose]
 E --> F{Inside verified display field?}
 F -->|Yes| G[Show brief cue]
 F -->|No| H[Audio only]
 E --> I[Drop stale anchors]
~~~

For a true overlay calibrate camera-to-eye geometry and object depth. Update the projected bearing with timestamped head pose. Hide cues when tracking fails. Measure angular offset from the target, delay during turns, dropout and time to reacquire. Keep raw frames transient and hardware capture indication active.

## Supplier and bench decision

Ask TDK and QD Laser for a sealed monocular evaluation engine and a field plot referenced to the pupil, explicitly excluding spectacle reflectors. Request the exit location, gaze range, complete mass, power, thermal path, OEM terms and fault documentation. Compare the entire assembly with the [space budget](retinal.md). The extra 0.7936 cm³ is behind the head.

Use an inert headform and a CAD visibility study first. Include eyelid and cheek obstruction and measured C1/C2 drift. A qualified optical lab should evaluate any sealed engine with an artificial eye and assess nominal and fault exposure before wearer use. [IEC fault guidance](https://webstore.iec.ch/en/publication/67231). Never align an exposed laser on a person.

If only lower-field cues are possible, preserve the open design and use audio for targets elsewhere. If central registration is essential, reconsider the position of the final optical surface before changing the battery or compute design.

[All six manufacturer PDFs and related sources](../../references/optics/README.md)

[Geometry calculations and interactive model](geometry.md)

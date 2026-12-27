# ARIS

**Single-ear spatial computer · Prototype 1 research**

Imagine repairing a bicycle. You ask which fastener comes next. A short cue appears beside the part, then disappears as you return to work. ARIS aims to bring digital assistance into the scene while you keep your eyes and hands on the task.

[![Revision C concept seen from the left and rear](references/aris/worn-c.png)](references/aris/worn-c.png)

**Where we stand.** The form, interaction model and engineering studies are documented. The wearable has yet to be built. The central question is whether a small, safe display can keep a cue aligned with a real object as the wearer moves.

## Contents

[Gaze and retinal projection](#gaze-and-retinal-projection) · [Open-ear audio](#open-ear-audio) · [First integrated test](#first-integrated-test)

[How ARIS works](#how-aris-works) · [Design gallery](#design-gallery) · [Inside the wearable](#inside-the-wearable) · [Fit and heat](#fit-and-heat) · [Optical geometry](#optical-geometry) · [Battery and power](#battery-and-power)

[Flowchart library](#flowchart-library) · [Roadmap](#roadmap) · [Manufacturer diagrams](#manufacturer-diagrams) · [Visual inspiration](#visual-inspiration) · [Research desk](#research-desk)

All illustrations appear on this page. Select one to enlarge it. Product renders are concepts, dimensions are trial assumptions, and supplier images show other hardware.

## How ARIS works

### One request, one cue

| What happens | What the wearer experiences |
|---|---|
| At rest | The scene stays clear. Capture is off. |
| “Which bin has the spare cable?” | A visible indicator signals capture. Local software reads the labels. |
| The target is clear and in view | A small arrow points to the bin. |
| The target is outside the display area | Optional audio gives a direction. |
| Recognition is uncertain or tracking fails | The arrow clears. ARIS can ask for another look. |
| The wearer disables sensing | Capture stops and transient scene data is discarded. |

The first proposed demonstration uses a known tabletop object. A real implementation must account for the offset between camera and eye, estimate depth, and update the cue as the head turns. A fixed icon would move with the wearer and drift away from the object.

**Privacy by default.** The core task should run on the wearable with radios off. A physical control disables sensing. The external indicator follows capture hardware. Raw frames, audio and gaze history stay out of routine logs. Apps request a cue through a permission service. An independent safety controller can inhibit optical output.

[Interactive cue demo](engineering/prototype-1/cue-demo.html) · [Optical geometry explorer](engineering/prototype-1/explorer.html) — download the HTML to interact locally. GitHub displays the source.

[↑ Contents](#contents)

## Design gallery

### Identity studies

| Angular mark | Curved mark | Early launch artwork |
|---|---|---|
| [![Angular mark](references/aris/01.png)](references/aris/01.png) | [![Curved mark](references/aris/02.png)](references/aris/02.png) | [![Early launch artwork](references/aris/03.png)](references/aris/03.png) |

The three marks explore a shared visual identity. The early tagline is part of the artwork. ARIS is the working product name.

| Early form study A | Early form study B |
|---|---|
| [![Early form study A](references/aris/04.png)](references/aris/04.png) | [![Early form study B](references/aris/05.png)](references/aris/05.png) |

### From a short temple arm to an open rear band

| First worn concept | Early placement sketch |
|---|---|
| [![First worn concept](references/aris/concept.png)](references/aris/concept.png) | [![Early placement sketch](references/aris/layout.svg)](references/aris/layout.svg) |

The original arm ended beside the temple. The early sketch concentrated the mass around one ear. Extending the rear support introduced more room to distribute weight.

| Revision B · extended arm | Overhead orientation |
|---|---|
| [![Revision B · extended arm](references/aris/exterior.png)](references/aris/exterior.png) | [![Overhead orientation](references/aris/top.svg)](references/aris/top.svg) |

Revision B established a free tip with an air gap and a padded arc. The overhead sketch shows the intended direction of the optical exit. The Revision C profile at the top of this page sets its height.

| Revision C · free right ear | Bare arm and optional clear extension |
|---|---|
| [![Revision C · free right ear](references/aris/right-c.png)](references/aris/right-c.png) | [![Bare arm and optional clear extension](references/aris/hoe-comparison.png)](references/aris/hoe-comparison.png) |

Revision C moves the tip below the eye. One triangular loop locates the device. The rear band ends before the other ear. The clear tab is an optical experiment. The bare arm remains the reference shape.

[↑ Contents](#contents)

## Inside the wearable

A pendant follows the chest. A watch requires a glance at the wrist. The ear position follows head motion and supports private audio, at the cost of tighter limits on heat, fit and weight.

| Assembly | Job | First thing to establish |
|---|---|---|
| Optical engine | Deliver a monocular image | Usable field and complete package dimensions |
| Safety and alignment | Inhibit output when unsafe | Documented fault response and alignment range |
| Compute and storage | Run local AI, graphics and settings | Peak RAM, model size, update space and power |
| Sensors | Capture the scene and head motion | Timestamp accuracy and calibration |
| Power | Protect the cell and regulate voltage | Peak current, runtime and temperature |
| Structure | Carry loads, spread heat and route signals | Drift, pressure and cable durability |
| Interaction | Accept physical, gesture or voice input | False activations and an accessible fallback |
| Privacy | Gate capture and protect saved data | Independent stop control and deletion |

**Proposed data path** · Camera and motion sensor → local recognition → object position → cue selection → optical driver or audio. The power controller supplies regulated rails. Safety and privacy controls must keep working if the main software stalls.

[↑ Contents](#contents)

## Fit and heat

[![C1 and C2 profiles with unrolled band](engineering/prototype-1/comparison.svg)](engineering/prototype-1/comparison.svg)

C1 places the rear midpoint 40 mm above the ear reference. C2 lowers it to that reference. Hold total mass constant and compare upward slip, neck clearance, pressure and tip drift after refitting.

| Trial measurement | Starting assumption |
|---|---|
| Head fixture | 155 × 195 mm, with width trials from 145 to 165 mm |
| Rear arc | 240 mm along curve × 20 mm high, 10 mm electronics depth plus 2 mm liner |
| Loop | 52 × 78 mm exterior, 40 × 66 mm opening |
| Arm | 100 mm projected length, compare 90 and 110 mm substitutes |
| Tip | 18 × 8 × 7 mm outside, 14 × 5 × 4 mm inside |
| Flexible strip | Compare 0.8 and 1.0 mm sections. The thicker strip has about 1.95 times the local bending stiffness for equal material and width. |

**Comfort.** Keep rigid boards and cells out of bending zones. Use broad, rounded contact areas and the lowest retaining force that prevents slip. Measure pressure peaks and cheek clearance while speaking, smiling and turning with a blunt unpowered mockup.

**Heat.** Route processor heat through an interface pad and insulated graphite or aluminium spreader to the outside shell. Keep that path away from contact pads and the cell. Measure inside and outside temperatures with partial airflow obstruction. Reduce workload or stop when required. No contact-temperature limit has been validated.

[↑ Contents](#contents)

## Optical geometry

### Why the low tip is difficult

[![Reflected and direct paths to the eye](engineering/prototype-1/open-view.svg)](engineering/prototype-1/open-view.svg)

A scanned display synchronizes colour with a moving mirror. Relay optics deliver the image to the pupil. The eye box is the region where the image remains usable. A cue can reach the pupil yet appear below the point the wearer is looking at.

In the example the tip sits 20 mm forward and 12 mm below the pupil. The centre ray arrives about 31° below forward. With a 4 mm pupil and 4 mm emitting window, the nearest ray in that plane is still about 22° low. Looking down changes gaze. Eye tracking alone cannot create a missing forward path.

[![Nine possible optical paths](engineering/prototype-1/paths.svg)](engineering/prototype-1/paths.svg)

A raised exit risks blocking the scene. A transparent reflector could redirect the image while passing scene light. A guide could carry it to a higher exit. A contact optic changes the wearing requirement, and projection onto objects depends on external surfaces.

### What a transparent tab could change

[![Partial mirrors, holograms and metasurfaces](engineering/prototype-1/surfaces.svg)](engineering/prototype-1/surfaces.svg)

A partial mirror splits light and can produce ghost reflections. A volume hologram redirects selected wavelengths and angles. A metasurface uses nanoscale features. Each needs support. In this model even the nearest forward ray misses the unmodified tip by 8 mm.

[![Proposed guided holographic optical element](engineering/prototype-1/guided.svg)](engineering/prototype-1/guided.svg)

A holographic optical element (HOE) could redirect a prepared image out of the clear guide. The film itself has no pixels. The input coupler, internal propagation and exit all need to work together. Start with one symbol and measure visibility against bright and dark backgrounds.

[![Projected footprint of three candidate apertures](engineering/prototype-1/hoe-sizes.svg)](engineering/prototype-1/hoe-sizes.svg)

| Study | Active width | Estimated rise | Assumed field |
|---|---:|---:|---:|
| Narrow pupil sample | 3.40 mm | 11.70 mm | 4° |
| Full pupil | 6.40 mm | 13.20 mm | 4° |
| Wider field | 11.50 mm | 15.75 mm | 10° |

The 4 × 12 mm mockup leaves virtually no spare width after borders. Compare a 7 × 14 mm passive shape for more coverage. Neither establishes a usable eye box. Use an artificial eye and qualified optical safety assessment of normal operation and faults before powered wearer trials.

[↑ Contents](#contents)

## Gaze and retinal projection

**First experiment.** Look at one of three parts on a table. ARIS highlights the likely part on a laptop preview. Press the ear-loop button to hear its name. Look away or blink and the highlight clears. This tests whether gaze helps selection before any display is worn.

[![ARIS side view showing the inward camera, clear optical tab, voice microphone and open-ear speaker](references/aris/gaze-audio.svg)](references/aris/gaze-audio.svg)

**Read the side view.** Orange marks the camera’s view of the eye. Teal traces the proposed display path. Purple marks the sound outlet. The sketch omits the scene camera, optical feed and wiring for clarity. It is a placement study without verified ray paths or scale.

### Three different jobs

| Question | Hardware and mechanism | Failure to watch for |
|---|---|---|
| Where is the wearer looking? | An inward camera below the eye images the pupil. Fit an ellipse to its visible edge and use calibrated eye features to estimate direction. | Lashes, reflections and a low viewing angle can hide the pupil. |
| Which object is there? | An outward camera on the arm sees the table. Map gaze into its image and compare with detected object boundaries. Time-align the cameras and motion sensor. | Nearby objects shift between eye and camera views. A direction alone gives no unique depth. |
| Can the wearer see a cue? | The proposed guide carries a scanned image to a transparent outcoupler near the line of sight. Its exit pupil must overlap the wearer’s pupil. | A correctly identified target can still fall outside the display or the eye can leave the viewing region. |

**Gaze selects content.** Pupil position helps estimate whether the display is visible. Neither measurement steers a beam by itself. For the [existing geometry](#optical-geometry), a tip 12 mm low and 20 mm forward still needs a forward optical path. Keep the 4 × 12 mm tab removable. Its ability to deliver a central image remains unproven.

```mermaid
flowchart TD
    E[Inward camera] --> P[Pupil features and confidence]
    P --> G[Calibrated gaze in scene coordinates]
    S[Scene camera and motion timestamps] --> G
    S --> O[Object boundaries and depth estimate]
    O --> T{One reliable match?}
    G --> T
    T -->|No| X[Clear stale cue and wait]
    T -->|Yes| C[Preview selection and wait for confirmation]
    C --> A[Optional spoken label]
    C --> V[Proposed visual cue]
    V --> B{Within viewing region and independent hardware permit?}
    B -->|No| D[Optical output disabled]
    B -->|Yes| F[Enclosed display test fixture only]
```

### What fits at the tip

The 14 × 5 × 4 mm cavity holds **280 mm³ gross**. A 10.8 × 5.5 × 2.7 mm TDK module occupies about 160 mm³ by bounding box. The apparent 120 mm³ remainder is misleading. The module exceeds the straight cavity width by 0.5 mm before mounting, cables or scanning optics. [TDK source drawing and dimensions](#03--inside-the-rgb-light-source)

| Candidate | Evidence | Decision |
|---|---|---|
| [OMNIVISION OV9281](https://www.ovt.com/products/ov9281/) | Global shutter, near-infrared sensitivity, 1280 × 800 at up to 120 frames/s. At that rate frames start about 8.3 ms apart. | Try an external camera board with a close-focus lens. Sensor specifications exclude board, optics and processing delay. |
| [OMNIVISION OVM6948](https://www.ovt.com/products/ovm6948/) | 0.65 × 0.65 × 1.158 mm packaged medical camera. | Size reference only. Verify contrast, focus, frame rate and interface before considering it for gaze. |
| Separate camera window beside the guide | An opaque divider can reduce stray light. Independent mounts let us vary the viewing angle. | Preferred fixture. Check for clipped pupil edges and reflections with an artificial eye. |
| Shared aperture with a wavelength-selective splitter | Could route the camera view through some of the display optics. | Defer until we can measure ghost images, losses and alignment tolerance. |
| Camera farther back on the arm | Frees the tip for the guide and its support. | Compare pupil visibility from the side. Reject if the cheek or lashes block the image. |

**Calibration and repeatability.** Start with passive ambient light and a monitor. Collect nine known gaze targets, validate on different points, then repeat at two table depths and after removing and refitting C1 and C2. With one eye, calibration at a single distance can drift at another. See [Pupil Labs’ calibration and gaze mapping guide](https://docs.pupil-labs.com/core/software/pupil-capture/).

Record median and 95th-percentile angular error, missing frames, wrong selections, and camera-to-preview delay. At 500 mm, 1° corresponds to about 8.7 mm on the table. Two screws 10 mm apart leave little margin. If uncertainty overlaps both, ask the wearer to choose. Store aggregate results locally and discard eye images by default.

**Optical boundary.** Keep the wearable unpowered optically. Use a separate enclosed bench and artificial eye for display work. Loss of tracking, stale data or a scan fault must blank output, with hardware shutdown independent of the application. Tracking is no guarantee of eye safety. Require qualified assessment of the complete system and fault modes before human exposure, including any future infrared illumination. See [IEC 60825-1 for laser products](https://webstore.iec.ch/en/publication/3587) and [IEC 62471 for lamps and LEDs](https://webstore.iec.ch/en/publication/7076).

[↑ Contents](#contents)

## Open-ear audio

**Borrow the feel of the AURA player.** Put a small ridged wheel on the rear shoulder of the loop. Turn for volume, press to pause or replay a cue, and use a separate latching switch to cut microphone power. Test a flat rocker against the wheel. Turning a stiff dial could shift the tip and spoil gaze calibration. The player artwork is a control reference, with no assumed battery life or electronics carried over.

### From a digital cue to sound

```mermaid
flowchart LR
    A[Local speech or alert] --> M[Mono mix and volume limiter]
    W[Tactile wheel] --> M
    M -->|I2S| D[Class D amplifier]
    D --> S[Speaker diaphragm]
    S --> P[Short outlet toward ear]
    M -->|Playback reference| E[Echo cancellation]
    V[Voice microphone] --> E
    E --> R[Local command recognition]
    H[Physical mic switch] --> V
```

The amplifier drives current through a speaker coil. The diaphragm moves air through a short outlet aimed toward the ear opening. Keep the front outlet separate from the rear air cavity so opposing pressure waves do not cancel around the driver. Start with a gasketed removable pod above and slightly forward of the ear. Leave the canal open. Place the microphone farther forward with vibration isolation and wind mesh.

| Bench part | Role | Integration check |
|---|---|---|
| [Analog Devices MAX98357A](https://www.analog.com/en/products/MAX98357A.html) | Receives digital I²S audio and drives one speaker. | Start with a development board and dummy load. Limit output for the speaker and verify acoustic level on a fixture. |
| [Same Sky CDM-12008](https://www.sameskydevices.com/product/audio/speakers/miniature-%2810-mm~40-mm%29/cdm-12008) | 12 mm diameter, 3 mm deep, 8 Ω, 0.5 W speaker for speech trials. | The nominal loop rail is only (52 − 40) / 2 = 6 mm wide. A flush 12 mm driver needs a wider pod plus a cavity, mesh and gasket. |
| [Infineon IM72D128](https://www.infineon.com/part/IM72D128) | Digital MEMS microphone for local voice commands. | Verify host input support. Begin with push-to-talk and pause playback during recording. Add echo cancellation for overlapping speech later. |

**Why open-ear first?** [Sony’s open-ring earbuds](https://electronics.sony.com/audio/headphones/truly-wireless-earbuds/p/wfl900-w) illustrate ambient listening. Our off-ear pod has a different acoustic path. Expect leakage and variable bass as the gap changes. Bone conduction is worth comparing if leakage is excessive, but requires stable skin contact and a vibration test at the camera. A single speaker delivers mono. Use spoken directions such as “second screw on the left” and reserve stereo music for paired headphones.

**Privacy and power.** Nearby people may hear prompts. Suppress sensitive content unless the wearer explicitly requests playback. Keep the mic off by default and show capture state from the hardware. Measure idle, short prompts and continuous playback separately. A speaker’s 0.5 W rating cannot predict battery life. Compare average battery power for the same scripted task with audio enabled and disabled.

### First integrated test

| Run | What to do | What decides the next revision |
|---|---|---|
| 1 · Fit | Attach inert camera and speaker masses to both band variants. Turn the wheel, speak and refit. | Compare tip drift, pressure, pod mass and the change in gaze error. |
| 2 · Listen | On an ear fixture, compare two outlet angles at matched ear level. Measure leakage 1 m away and vibration in the eye image. | Choose the quieter external result that preserves speech clarity and tracking. |
| 3 · Select | Use three known objects, a monitor preview and confirmed spoken labels. Include blinks, ambiguous targets, mute and unplugged cameras. | Count wrong labels, missed selections and stale highlights. Reject any build that speaks unconfirmed labels or captures while muted. |

**Status** · Placement proposal and bench shortlist. No component fit, optical safety, acoustic performance or battery runtime has been demonstrated.

[↑ Contents](#contents)

## Battery and power

[![Original battery versus the 20 percent option](engineering/prototype-1/retinal.svg)](engineering/prototype-1/retinal.svg)

| Zone | Trial usable box in mm | Volume in cm³ | Dummy mass |
|---|---|---:|---:|
| Tip | 14 × 5 × 4 | 0.280 | 3 g |
| Ear junction | 20 × 10 × 5 | 1.000 | 5 g |
| Compute and storage | 40 × 16 × 4 | 2.560 | 9 g |
| Battery | 40 × 16 × 4 | 2.560 | 12 g |
| Power and controls | 38 × 16 × 4 | 2.432 | 5 g |
| Frame, liner and connections | Distributed | — | 26 g |
| **Trial total** | **Five separate spaces** | **8.832** | **60 g** |

Reducing the battery share from 29% to 20% releases **0.7936 cm³ in the rear band** before wiring and partitions. The optical tip stays the same size. At an illustrative 350 Wh/L and 80% usable energy, runtime falls by 31%.

| Battery option | Nominal energy | 0.5 W load | 1 W load | 2 W load |
|---|---:|---:|---:|---:|
| Original | 0.896 Wh | 86 min | 43 min | 21.5 min |
| Compact | 0.618 Wh | 59 min | 29.7 min | 14.8 min |

The compact option allows about 0.99 W average for a 30-minute demonstration. Confirm actual pack size, peak current and system draw before choosing.

[↑ Contents](#contents)

## Flowchart library

Read the arrows from top to bottom. Teal nodes indicate decisions. The numbered sources are available in the [editable chart library](engineering/prototype-1/charts/README.md).

How a request becomes a brief response, and when to stay quiet.

| 04 · Object recognition | 10 · Selective AI cues |
|---|---|
| [![04 · Object recognition](engineering/prototype-1/charts/04-object-recognition.png)](engineering/prototype-1/charts/04-object-recognition.png) | [![10 · Selective AI cues](engineering/prototype-1/charts/10-selective-ai-cues.png)](engineering/prototype-1/charts/10-selective-ai-cues.png) |

How to remove stale labels and separate app requests from hardware control.

| 11 · Tracking an object | 02 · ARIS OS concept |
|---|---|
| [![11 · Tracking an object](engineering/prototype-1/charts/11-object-tracking.png)](engineering/prototype-1/charts/11-object-tracking.png) | [![02 · ARIS OS concept](engineering/prototype-1/charts/02-aris-os-concept.png)](engineering/prototype-1/charts/02-aris-os-concept.png) |

How the modules connect and which decisions depend on optical measurements.

| 01 · Electronics and power | 05 · Prototype build sequence |
|---|---|
| [![01 · Electronics and power](engineering/prototype-1/charts/01-electronics-and-power.png)](engineering/prototype-1/charts/01-electronics-and-power.png) | [![05 · Prototype build sequence](engineering/prototype-1/charts/05-prototype-build-sequence.png)](engineering/prototype-1/charts/05-prototype-build-sequence.png) |

How light reaches the eye and where independent shutdown acts.

| 08 · Retinal display and interlock | 09 · Holographic optical path |
|---|---|
| [![08 · Retinal display and interlock](engineering/prototype-1/charts/08-retinal-display-and-interlock.png)](engineering/prototype-1/charts/08-retinal-display-and-interlock.png) | [![09 · Holographic optical path](engineering/prototype-1/charts/09-holographic-optical-path.png)](engineering/prototype-1/charts/09-holographic-optical-path.png) |

Where the heat travels and how control software responds.

| 06 · Passive cooling | 07 · Temperature control |
|---|---|
| [![06 · Passive cooling](engineering/prototype-1/charts/06-passive-cooling.png)](engineering/prototype-1/charts/06-passive-cooling.png) | [![07 · Temperature control](engineering/prototype-1/charts/07-temperature-control.png)](engineering/prototype-1/charts/07-temperature-control.png) |

How future sensing stays separate from the core prototype.

| 03 · Development roadmap | 12 · Ear EEG research |
|---|---|
| [![03 · Development roadmap](engineering/prototype-1/charts/03-development-roadmap.png)](engineering/prototype-1/charts/03-development-roadmap.png) | [![12 · Ear EEG research](engineering/prototype-1/charts/12-ear-eeg-research.png)](engineering/prototype-1/charts/12-ear-eeg-research.png) |

[↑ Contents](#contents)

## Roadmap

| Stage | Evidence needed to advance |
|---|---|
| P1 · Feasibility | One local task, measured fit, eye-box feasibility and an optical safety review |
| P2 · Integrated wearable | Repeatable alignment, reliable privacy controls, measured battery life and temperatures |
| P3 · Software platform | Drivers, permissions, accessible input and secure updates before choosing a custom OS |
| Generation 1 | Reliability, manufacturing, compliance and rights review |
| Generation 2 | Smaller packaging and better assistance without increased distraction |

### Research X · Optional ear sensing

[![Candidate removable sensing liner around the ear](research/ear-loop.svg)](research/ear-loop.svg)

Ear EEG measures small voltage differences. A future study could ask whether a response to a known sound repeats after refitting. Jaw motion and blinking can overwhelm the signal. Keep sensing opt-in, protect neural data, and retain physical controls. The diagram identifies research regions only.

[↑ Contents](#contents)

## Manufacturer diagrams

QD Laser and TDK provide the following examples. Compare their complete optical paths with the ARIS proposal. Select a source for the original PDF.

### 01 · How projection and the real scene meet

[![How projection and the real scene meet](references/optics/figures/01-scene.png)](references/optics/figures/01-scene.png)

Follow the beam from the scanning mirror to the reflecting mirror and through the pupil. The two scenes illustrate the intended overlay at different viewing distances. The reflector is a separate part that ARIS still needs to account for.  [Source · QD-VISIRIUM, page 1](references/optics/QD-VISIRIUM.pdf#page=1)

### 02 · Two ways to form an image

[![Two ways to form an image](references/optics/figures/02-paths.png)](references/optics/figures/02-paths.png)

Compare the optical paths. Look for where each design creates an image and what sits in front of the eye.  [Source · QD-VISIRIUM, page 1](references/optics/QD-VISIRIUM.pdf#page=1)

### 03 · Inside the RGB light source

[![Inside the RGB light source](references/optics/figures/03-source.png)](references/optics/figures/03-source.png)

**フルカラーレーザーモジュール** means “full-colour laser module.” **試作品仕様** means “prototype specifications.” The rainbow arrow represents one combined output. The table lists red (638 nm), green (520 nm) and blue (455 nm), a module weight of 0.38 g and power consumption up to 320 mW.

**Packaging note.** The photo marks 10.5 mm, while the table and feature list give 10.8 × 5.5 × 2.7 mm. Use the longer figure for preliminary layout and confirm the drawing before fixing the enclosure. Allow separate space for the scanner and relay optics.  [Source · TDK-2025-CEATEC, page 2](references/optics/TDK-2025-CEATEC.pdf#page=2)

### 04 · How TDK shrinks the module

[![How TDK shrinks the module](references/optics/figures/04-combining.png)](references/optics/figures/04-combining.png)

**小型化の手法** means “how the module is made smaller.” On the left, **空間光学方式** (free-space optics) uses separate lenses and mirrors to combine three beams. Several parts need individual alignment. On the right, **平面光波回路方式** (planar lightwave circuit) routes the colours through tiny guides on a chip. Fewer parts need alignment. The 6.7 × 5.5 mm drawing illustrates this combining stage. Use the packaged dimensions in figure 03 for fit estimates.  [Source · TDK-2025-CEATEC, page 3](references/optics/TDK-2025-CEATEC.pdf#page=3)

### 05 · From source to scanned image

[![From source to scanned image](references/optics/figures/05-scanner.png)](references/optics/figures/05-scanner.png)

**視野角の拡大** means “widening the field of view.” Follow the light from the lower right to the MEMS scanning mirror, then across the adjustable mirror and optical unit to the curved reflector above the eye. The blue arc marks the angular span of the image.

**解像度** means resolution (1280 × 720). **視野角（対角 約70°）** means approximately 70° diagonally. **アイボックス7mm以上** describes a viewing region at least 7 mm across where the eye can receive the image. These figures describe the complete demonstration glasses. ARIS still needs to measure how far the ear loop can shift before the cue disappears.  [Source · TDK-2025-CEATEC, page 4](references/optics/TDK-2025-CEATEC.pdf#page=4)

### 06 · What field of view changes

[![What field of view changes](references/optics/figures/06-field.png)](references/optics/figures/06-field.png)

**ディスプレイサイズ換算** means “equivalent screen size.” **約** means “approximately.” Imagine standing 2 m from a wall. The left image spans 70° diagonally, like a 110-inch screen. The right spans 45°, like a 65-inch screen. For ARIS, the useful question is how much of that view a single readable label needs.  [Source · TDK-2025-CEATEC, page 5](references/optics/TDK-2025-CEATEC.pdf#page=5)

### 07 · Where the electronics go

[![Where the electronics go](references/optics/figures/07-packaging.png)](references/optics/figures/07-packaging.png)

Look for the separate box alongside the eyewear. The ARIS weight budget must include onboard electronics as well as the frame.  [Source · QD-VISIRIUM, page 2](references/optics/QD-VISIRIUM.pdf#page=2)

### 08 · The eye and reflecting mirror

[![The eye and reflecting mirror](references/optics/figures/08-eye.png)](references/optics/figures/08-eye.png)

The enlarged side diagram distinguishes the scanner from the final reflector. Compare this with the proposed clear tab.  [Source · QD-RETISSA, page 2](references/optics/QD-RETISSA.pdf#page=2)

### 09 · Other ways to package retinal projection

[![Other ways to package retinal projection](references/optics/figures/09-handheld.png)](references/optics/figures/09-handheld.png)

These handheld examples illustrate different mounting arrangements. A wearable must maintain alignment as the head moves.  [Source · QD-2019-Handy, page 1](references/optics/QD-2019-Handy.pdf#page=1)

### 10 · Earlier source dimensions

[![Earlier source dimensions](references/optics/figures/10-2022.png)](references/optics/figures/10-2022.png)

Compare this 2022 specification table with the later module slide above. Keep the two revisions separate when estimating fit.  [Source · TDK-2022-FCLM, page 2](references/optics/TDK-2022-FCLM.pdf#page=2)

**What the supplier data means for ARIS.** The 2022 TDK source is listed at 10.8 × 5.5 × 2.6 mm. The 2025 table gives 2.7 mm thickness and 0.38 g. Both exceed the proposed 5 mm width in straight mounting. Their complete glasses demonstration also includes scanning and relay hardware. No complete engine has been selected.

[↑ Contents](#contents)

## Visual inspiration

[Hardware labels](#augma-hardware-labels) · [Interface translations](#reading-the-interface)

The English notes below cover the readable Japanese callouts. Small or blurred print is left untranslated. The ARIS suggestions are our own design ideas.

The original Augma references from *Sword Art Online: Ordinal Scale* helped define the early brief. These third-party images document inspiration. Dimensions, commercial rights and technical performance cannot be inferred from them.

| First arm profile | Rear sweep |
|---|---|
| [![First arm profile](references/aris/ref-1.png)](references/aris/ref-1.png) | [![Rear sweep](references/aris/ref-2.png)](references/aris/ref-2.png) |

| Inner padding | Prop sheet |
|---|---|
| [![Inner padding](references/aris/ref-3.png)](references/aris/ref-3.png) | [![Prop sheet](references/aris/ref-4.png)](references/aris/ref-4.png) |

### Augma hardware labels

**プロップデザイン** means “prop design.” **オーグマー** is the device name, Augma. Read the upper drawing from the rear band toward the tip, then use the lower drawing to see what faces the wearer.

| Where to look | Japanese label | English meaning |
|---|---|---|
| Padded rear band | バイタルシェイプドモールドボディ | “Vital-shaped moulded body,” a stylised name for the contoured shell. The label gives no material specification. |
| Front tip | 視線検出カメラ搭載ダイレクトプロジェクトシステム | Direct projection system with a gaze-detection camera. The drawing groups sensing and projection at the tip but leaves the optical path unspecified. |
| Lower loop | ここの○部分光ります | The circled area here lights up. The note does not specify what the light signals. |
| Upper inner loop | 脳内スキャンセンサー | Brain-scanning sensor. This is a fictional feature. Ear EEG is a separate research question. |
| Ear opening | サウンドインジェクションスピーカー | “Sound injection” speaker. The arrow points toward the ear. The audio technology is unspecified. |
| Bottom contact | 発汗・脈センサー | Sweat and pulse sensor. The arrow marks a possible skin-contact point. |

**ARIS design idea.** Use the sketch to plan three separate fit checks. Does the tip stay aligned during head movement? Is the ear opening clear? Does the lower pad maintain gentle contact when the wearer speaks?

| Under-eye position | Loop proportions | Rear support |
|---|---|---|
| [![Under-eye position](references/aris/c-1.png)](references/aris/c-1.png) | [![Loop proportions](references/aris/c-2.png)](references/aris/c-2.png) | [![Rear support](references/aris/c-3.png)](references/aris/c-3.png) |

| Temple detail | Red rim study | Blue rim study |
|---|---|---|
| [![Temple detail](references/augma/01-temple-detail.jpeg)](references/augma/01-temple-detail.jpeg) | [![Red rim study](references/augma/02-product-render-red-rim.jpeg)](references/augma/02-product-render-red-rim.jpeg) | [![Blue rim study](references/augma/03-product-render-blue-rim.jpeg)](references/augma/03-product-render-blue-rim.jpeg) |

| Handling and fit | Side profile |
|---|---|
| [![Handling and fit](references/augma/04-fit-and-wear.jpeg)](references/augma/04-fit-and-wear.jpeg) | [![Side profile](references/augma/06-device-in-use.jpeg)](references/augma/06-device-in-use.jpeg) |

### Reading the interface

Across the scenes, **西東京市** means “Nishitokyo City.” The weather tile shows 23°C. The clock stays at the top while the information tied to the current task changes.

| Food warning | Object information |
|---|---|
| [![Food warning](references/augma/05-contextual-food-overlay.jpeg)](references/augma/05-contextual-food-overlay.jpeg) | [![Object information](references/augma/11-food-recognition-overlay.jpeg)](references/augma/11-food-recognition-overlay.jpeg) |

**Read right to left for this pair.** On the right, レアチーズケーキ means “no-bake cheesecake.” The card shows カロリー (calories), 321 kcal, and 価格 (price), ¥298. On the left, あなたの一日のカロリーの目安 means “your estimated daily calorie target.” The large warning shows a change from identification to a personal alert. The exact trigger is unclear.

**ARIS idea.** Show the item name first. Reveal nutrition or price on request and identify the source, such as a menu. A photo alone cannot establish those exact values.

| Messaging | Spatial audio |
|---|---|
| [![Messaging](references/augma/07-social-chat-overlay.jpeg)](references/augma/07-social-chat-overlay.jpeg) | [![Spatial audio](references/augma/08-spatial-companion-audio.jpeg)](references/augma/08-spatial-companion-audio.jpeg) |

**Left · Messaging.** キリトへのプレゼント楽しみね！ roughly means “Looking forward to the present for Kirito!” うん、がんばるね！ means “Yeah, I’ll do my best!” The keys あ・か・さ represent groups of Japanese syllables. The split keyboard keeps the middle open.

**Right · Audio.** SonarAudioを設定中です means “Setting up SonarAudio.” The hand is beside a floating device list. For ARIS, a short pairing confirmation could replace the list once the wearer chooses a device.

| Social companion | Navigation |
|---|---|
| [![Social companion](references/augma/09-social-companion.jpeg)](references/augma/09-social-companion.jpeg) | [![Navigation](references/augma/10-city-navigation-overlays.jpeg)](references/augma/10-city-navigation-overlays.jpeg) |

**Left · Café.** The upper-right notice includes ダウンロード中, “downloading.” The name and number above the seated person are separate from that status message. The image does not explain the number. ARIS could reserve personal labels for people who choose to share them.

**Right · City.** The blue signs include 地下鉄 (subway), 出口 (exit) and 入口 (entrance). A10 出口 means “Exit A10.” The labels connect to specific places. For a wearer trying to leave the station, ARIS could show just the chosen exit and hide unrelated shop labels.

The interface references explore many simultaneous overlays. The first ARIS task instead keeps one useful cue visible only as long as the wearer needs it. The hardware studies guide independent work on the loop contour, arm and band.

[↑ Contents](#contents)

## Research desk

**What changed.** We separated the one-ear mounting requirement from the one-eye display requirement. The early short arm led to a longer suspended tip. Measuring the direction of the last light path exposed the limits of that tip. The clear tab and two band heights remain competing research options.

**Next decision.** Measure actual pupil-relative positions on inert fixtures, compare them with an optical supplier’s field plot and check the full assembly against the mass and power budgets. Record failures as well as successful trials.

[Vision and roadmap](research/vision-roadmap.md) · [Journal](research/journal.md) · [Requirements](engineering/prototype-1/requirements-and-decisions.md) · [Work breakdown](engineering/prototype-1/work-breakdown.md) · [Fit worksheet](engineering/prototype-1/fit-trials.csv) · [Parts list](engineering/prototype-1/bom-template.csv)

[Original video](https://youtu.be/cxQgLIhVy2c) · [3D study A](https://skfb.ly/6Y8xT) · [3D study B](https://skfb.ly/orvxz) · [Design history](references/aris/README.md) · [Design rights review](research/design-review.md) · [EEG sources](research/ear-eeg.md)

[Six manufacturer PDFs](references/optics/README.md) · [Optical evidence](engineering/prototype-1/open-view.md) · [Display candidates](engineering/prototype-1/retinal.md) · [Battery calculations](engineering/prototype-1/battery-scenarios.csv) · [Geometry](engineering/prototype-1/geometry.md) · [HOE calculations](engineering/prototype-1/hoe.md) · [Thermal and fit](engineering/prototype-1/comfort.md)

### Detailed records
- [Single-ear industrial design](research/single-ear-design.md) — attachment geometry, finish options and a balance comparison for the first mockup.

- [Product thesis](research/product-thesis.md) — the product idea and experience principles.
- [Augma visual references](research/augma-visual-analysis.md) — form-factor and interface observations from the provided images.
- [AI and interaction model](research/ai-and-interaction.md) — how spatial context, AI, and input could work together.
- [Reality check](research/reality-check.md) — what is demonstrated today versus fictional or still speculative.
- [Sketchfab model register](research/sketchfab-models.md) — resolved model links, metadata, and download/license status.
- [Sources](research/sources.md) — links and provenance.
- [Prototype 1 engineering plan](engineering/prototype-1/README.md) — proposed scope, decisions, work breakdown, and BOM template.
- [Current technology landscape](research/current-technology.md) — direct retinal display, compute, privacy, and safety references.
- [P1 system architecture](engineering/prototype-1/system-architecture.md) — proposed modular internal layout under the confirmed constraints.
- [P1 electronics map](engineering/prototype-1/electronics-map.md) — functions, interfaces, data flow and order for the electronics groups.
- [P1 thermal management](engineering/prototype-1/thermal-management.md) — material options and the heat-spreading principles for a wearable.
- [Privacy model](engineering/prototype-1/privacy-model.md) — P1 data flow and privacy requirements.
- [Reference images](references/augma/) — the 11 images supplied for this research, kept as visual references.
- [ARIS visual board and source links](references/ARIS-visual-board.md) — an inline image gallery and one-page map to the supplied concept, model and engineering references.

[↑ Contents](#contents)

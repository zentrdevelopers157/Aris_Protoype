# Guided HOE | Keeping the scene visible

[Open the two designs](hoe.md) · [Download the offline cue demo](cue-demo.html) · [Manufacturer library](../../references/optics/README.md)

![Conceptual path through a guide](guided.svg)

The clear tab brings the last optical interaction up from the cheek to the forward sightline. Its visible surface can remain transparent to much of the outside scene. The proposed 4 × 12 mm outline is an appearance and fit study. No supplier has established that the image will remain visible or safe through it.

## What the guide must do

1. A sealed engine prepares the image. Each image direction carries different information. The input coupler redirects that light into the guide.
2. The substrate carries light by internal reflection. A thin strip alone cannot guarantee that all image directions reach the output. Some may miss it or scatter.
3. A recorded holographic optical element (HOE) near the top diffracts selected light back out. Straight-ahead imagery requires the corresponding outgoing light to overlap the forward pupil corridor. Light entering the pupil at another angle appears elsewhere in the field.
4. The physical scene remains directly visible. The HOE must also preserve useful scene contrast. An additive arrow can disappear against a bright background. It cannot paint an opaque black panel over the world.

A guide is a transport mechanism. It does not by itself establish retinal scanning, focus independence, alignment tolerance or safe exposure. A narrow pupil sample can produce a small viewing region. Eye tracking can detect departure from that region. Moving the output needs additional optical capability.

## Why start with one symbol?

The [earlier coverage estimate](hoe.md) almost consumes the proposed window after borders. Real tolerances, input area, packaging and optical efficiency remain unresolved. Evaluate a single-colour directional marker before text or RGB. An expanded eye box may consume light and area. Check ghost images, colour dispersion, alignment after refitting and leakage to bystanders. Compare both band heights on inert fixtures.

[Research on holographic guides](https://www.researchgate.net/publication/245414281_A_full-color_eyewear_display_using_planar_waveguides_with_reflection_volume_holograms) illustrates wavelength-selective redirection. A [prototype using two holographic elements](https://pubmed.ncbi.nlm.nih.gov/34809022/) explores a larger viewing region. [Waveguide colour research](https://www.nature.com/articles/s41377-025-01761-w) addresses dispersion. None establishes ARIS dimensions.

## When should AI show a cue?

~~~mermaid
flowchart TD
 A[Explicit request] --> B{Capture permitted?}
 B -->|No| C[Clear view]
 B -->|Yes| D[Indicate capture and process locally]
 D --> E{Reliable and current?}
 E -->|No| F[Clear cue and ask for another look]
 E -->|Yes| G{Inside calibrated field?}
 G -->|No| H[Optional audio direction]
 G -->|Yes| I[One short cue]
 I --> J[Clear on expiry, dismissal or tracking loss]
~~~

In the [interactive example](cue-demo.html), download the raw HTML and open locally. Choose Request, Aligned, then Tracking lost. The wearer sees a single arrow above a bin while the surrounding workshop stays visible. The buttons simulate state transitions. No camera or AI runs. For actual object registration, measure camera-to-eye calibration, depth, motion delay and anchor drift.

## Safety and future OS

The optical output defaults off until validated. An independent hardware safety path must override applications and the OS. Software removing a cue cannot substitute for optical shutdown. A qualified lab must assess the assembled system under normal use and faults using an artificial eye before wearer trials. [IEC TS 60825-20](https://webstore.iec.ch/en/publication/67231) covers fault considerations only.

After hardware selection, prototype a small local service that manages permission, cue lifetime, tracking and display availability. The app requests an outcome such as pointing to a bin. Keep hardware-specific optical control outside the app. Defer a custom OS decision until drivers, power states and hardware support are understood. A separate OS does not protect files already shared publicly.

[Compare the original QD Laser and TDK optical diagrams](../../references/optics/figures/README.md)

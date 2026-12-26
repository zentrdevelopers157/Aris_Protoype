# Centre of vision | Revision C decision

[Download the offline explorer](explorer.html) and open the saved HTML locally. GitHub displays source code. [Manufacturer PDFs](../../references/optics/README.md) · [Previous feasibility study](open-view.md)

![Nine optical routes](paths.svg)

**Keep the eye looking forward for the main comparison.** A cue on the centre of a display, an image at the point of fixation and a label registered to an object are separate tests. A downward glance changes fixation. It does not move a label onto a straight-ahead object.

## Geometry check

Approximate the viewing direction by the line from the entrance pupil centre to a distant target. This deliberately omits real-eye aberrations, individual offsets, accommodation and eyelid clearance. For an emitting point d ahead of that pupil and h below it, the incoming direction is atan(h/d) below forward. For lateral offset x, use atan(sqrt(x²+h²)/d). Looking straight ahead, an on-axis ray must have a clear horizontal path into some part of the pupil. Its last emitting or redirecting point must overlap the projected pupil in both axes.

**Example only.** At d = 20 mm, h = 12 mm and zero sideways offset, the centre ray is 31.0° low. A 4 mm pupil brings the nearest point-source direction to 26.6°. Even granting a full 4 mm vertical emitting aperture centred on the tip, the closest possible ray is atan((12−2−2)/20) = 21.8° low. These are air angles, not measured retinal positions. A centred distant pixel cannot be supplied from this envelope in clear air. Extending the arm reduces the angle but never brings a strictly displaced point exactly on axis at finite distance.

For a straight-through projected window at distance d, a full-pupil geometric coverage estimate is P + 2M + 2d tan(F/2), for pupil diameter P, vertical shift ±M and full vertical field F. At 4 mm, ±2 mm, 20 mm and 10° this is 11.5 mm. With no drift it is 7.5 mm. This is a projected footprint, not a universal minimum. A scanned narrow exit pupil may reduce instantaneous coverage at the cost of tighter tracking. A tilted patch needs a separate physical envelope. Repeat horizontally and check field corners.

## Routes by last optical interaction

| Sketch | Centre at forward fixation? | Tradeoff |
|---|---|---|
| 1. Fixed low exit through air | No for the example | Lower visual cue. Internal mirrors cannot change the final straight segment once it leaves the tip. |
| 2. Glance down | Only after gaze changes | Recheck pupil movement and occlusion. A 31° geometric offset is not a prescribed gaze rotation. |
| 3. Raise or deploy the exit | Possible in principle | A small output near a pupil edge could admit axial rays while leaving part of the pupil open. Risk of obstruction, diffraction and dropout. No full spectacle lens. |
| 4. Transparent partial reflector on a narrow support | Possible in principle | Reflect a prepared image while transmitting the scene. A flat reflector alone cannot focus a bare nearby emitter. Evaluate ghosting, contrast, edge visibility and support stiffness. |
| 5. Holographic or patterned reflector | Possible in principle | A small optical film could redirect selected light. Check substrate, angles, colour and efficiency. [Mirror array research](https://ieeexplore.ieee.org/abstract/document/9137259) |
| 6. Waveguide or prism | Possible in principle | Transport light to a forward exit. Requires a carrier across some of the view. [Display review](https://www.nature.com/articles/s41377-021-00658-8) |
| 7. Contact optic | Research only | Moves the redirector onto the eye and breaks the no-lens brief. [Contact display paper](https://onlinelibrary.wiley.com/doi/full/10.4218/etrij.2023-0508) |
| 8. Project onto a real object | Yes if looking at that illuminated surface | Shared, surface-dependent content with shadows. No private free-floating overlay. [Projection mapping](https://spectrum.ieee.org/shadow-free-spatial-augmented-reality) |
| 9. External source in the viewing direction | Environment-dependent | A prepared space supplies forward light. Loses standalone operation. |

These are representative geometry families. Retinal scanning, Maxwellian viewing, eye tracking and computational holography can change image generation or pupil delivery within a family. They do not erase the last-path constraint. [Exit pupil review](https://www.mdpi.com/2673-4591/34/1/13)

## P1 recommendation

Preserve the original no-front-element configuration as the control. If a small transparent surface is acceptable, compare route 4 first, with route 3 as a no-spectacle alternative. Neither is approved for the exterior. Carry the additional support, optics and moment against the 3 g tip target. The 0.7936 cm³ rear reserve cannot carry the forward optical surface.

1. Measure forward, vertical and lateral offsets on inert C1 and C2 fixtures. Record after refitting, nodding and facial motion. Use an artificial pupil and back-trace a distant central target through a CAD visibility mask. Reject blocked central paths before sourcing emitters.
2. Compare centre, field corners, scene transmission, obscuration and dropout over measured drift. Record the actual fraction of pupil positions that pass. A clear ray proves access only. A resolved image still needs the correct wavefront.
3. Request a sealed engine field plot and independent fault evidence. Restrict powered evaluation to a qualified lab with an artificial eye pending safety assessment. [IEC fault scope](https://webstore.iec.ch/en/publication/67231)
4. For the AI demo, use a known object with a printed reference. Measure label error during turns, latency and loss of tracking. Fall back to audio whenever the target lies outside the validated field. A centred icon alone cannot demonstrate world registration.

[Three surface options and carrier footprint](surfaces.md)

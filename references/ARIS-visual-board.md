# ARIS visual board and source links

[Browse all five ARIS design studies and the latest illustration](aris/README.md) · [See the engineering sketch](aris/worn-c.md)

![Current single-ear concept](aris/worn-c.png)

This page puts the user-provided Augma images and the key ARIS research links in one GitHub-rendered view. Images are references for discussion and visual analysis; they are not manufacturing drawings or verified ARIS product assets.

## Device form references

**Read the renders with the [single-ear brief](../research/single-ear-design.md).** The open loop surrounds one ear. The rear support stays on that side. See the [additional concept renders](https://chatgpt.com/share/6b2f50fe-94e0-83e8-9f28-22cedaae8138?ogimg=plain) for earlier iterations.

<table>
  <tr>
    <td align="center"><img src="augma/01-temple-detail.jpeg" width="360" alt="Augma temple detail"><br><strong>Temple detail</strong></td>
    <td align="center"><img src="augma/02-product-render-red-rim.jpeg" width="360" alt="Augma concept render with red rim"><br><strong>Product render — red accent</strong></td>
  </tr>
  <tr>
    <td align="center"><img src="augma/03-product-render-blue-rim.jpeg" width="360" alt="Augma concept render with blue rim"><br><strong>Product render — blue accent</strong></td>
    <td align="center"><img src="augma/04-fit-and-wear.jpeg" width="360" alt="Illustration showing handling and wearing the device"><br><strong>Fit and wear illustration</strong></td>
  </tr>
  <tr>
    <td align="center"><img src="augma/06-device-in-use.jpeg" width="360" alt="Device shown in use"><br><strong>Device in use</strong></td>
    <td align="center"><img src="augma/10-city-navigation-overlays.jpeg" width="360" alt="City scene with spatial navigation overlays"><br><strong>Spatial navigation</strong></td>
  </tr>
</table>

## Interface and experience references

[Read the Japanese screen labels in English](../README.md#reading-the-interface) · [Explore the translated hardware sketch](../README.md#augma-hardware-labels)

<table>
  <tr>
    <td align="center"><img src="augma/05-contextual-food-overlay.jpeg" width="360" alt="Food information and warning overlay"><br><strong>Contextual warning</strong></td>
    <td align="center"><img src="augma/11-food-recognition-overlay.jpeg" width="360" alt="Recognized food with contextual detail card"><br><strong>Object recognition card</strong></td>
  </tr>
  <tr>
    <td align="center"><img src="augma/07-social-chat-overlay.jpeg" width="360" alt="Social chat and text entry overlay"><br><strong>Messaging overlay</strong></td>
    <td align="center"><img src="augma/08-spatial-companion-audio.jpeg" width="360" alt="Spatial companion and audio settings"><br><strong>Spatial audio UI</strong></td>
  </tr>
  <tr>
    <td align="center"><img src="augma/09-social-companion.jpeg" width="360" alt="Social companion interface in a scene"><br><strong>Social companion</strong></td>
    <td align="center"><strong>Experience references</strong><br>All images are supplied visual references, not validated UI or hardware behavior.</td>
  </tr>
</table>

The full image-by-image notes are in [Augma visual analysis](../research/augma-visual-analysis.md).

## Source board

| Reference | What it contributes | ARIS record |
|---|---|---|
| [Augma video by VRelity](https://youtu.be/cxQgLIhVy2c) | Concept discussion and fictional Augma framing; not a hardware demonstration | [Timestamped notes and provenance](../research/sources.md) |
| [Shared ARIS concept discussion](https://chatgpt.com/share/6b2cd11d-0028-83ee-9b20-e28344968dec) | User-provided design context for form and experience | [Product thesis](../research/product-thesis.md) |
| [Sketchfab: Augma RDC First Stage](https://skfb.ly/6Y8xT) | First view-only 3D form reference | [Model metadata and access status](../research/sketchfab-models.md) |
| [Sketchfab: Augma](https://skfb.ly/orvxz) | Second view-only 3D form reference | [Model metadata and access status](../research/sketchfab-models.md) |
| [Current retinal-display research](../research/current-technology.md) | DRP, compute platform, privacy and laser-safety evidence | [Full source register](../research/sources.md) |
| [Prototype 1 plan](../engineering/prototype-1/README.md) | Proposed demo loop and engineering gates | [P1 system architecture](../engineering/prototype-1/system-architecture.md) |

## Design reading

- **Form:** preserve the thin Augma-inspired silhouette; the images do not give reliable dimensions or internal layouts.
- **Display:** the intended ARIS direction is monocular direct retinal projection. The anime UI images are experience references, not proof that those overlays work on a retinal display.
- **Interaction:** contextual cards, navigation, messaging and audio are candidate experience ideas. P1 should select one scenario and test it.
- **Engineering:** create original ARIS CAD after actual display, compute, battery and sensor envelopes are known. Do not treat the Sketchfab models as licensed CAD.

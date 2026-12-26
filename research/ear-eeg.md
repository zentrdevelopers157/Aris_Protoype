# Research X | Can the ear loop sense a deliberate response?

![Removable liner with proposed skin contact regions](ear-loop.svg)

Ear electroencephalography measures small voltage differences near the ear. The recordings can contain brain activity, eye movements, muscle activity and contact motion together. The first research question is whether a one-sided liner can measure a repeatable response to a known sound while the wearer remains comfortable. Free-form thought decoding and stimulation are outside this study.

## Evidence and limits

| Evidence | Implication for ARIS |
|---|---|
| [Bleichner and Debener, cEEGrid](https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2017.00163/full) describes flexible arrays around the ear. | Periauricular skin is a plausible location. A removable pressure liner needs its own validation against adhesive contacts. |
| [Comparative scalp, around-ear and in-ear recordings](https://www.nature.com/articles/s41598-025-25576-2) used dedicated electrodes and a shared reference and ground arrangement. | Results cannot simply transfer to an isolated single loop. Short local baselines may attenuate the signal of interest. |
| [Dry-contact ear EEG](https://pubmed.ncbi.nlm.nih.gov/30441575/) and [in-ear BCI research](https://www.nature.com/articles/s41467-023-39814-6) provide alternative interfaces. | In-ear hardware changes comfort and acoustic access. Keep the canal open for this concept. |
| [Physiological artifacts](https://pubmed.ncbi.nlm.nih.gov/28800744/) documents jaw and eye interference. | Chewing or speaking could look like a deliberate command. Include negative controls. |

## Proposed architecture

~~~mermaid
flowchart LR
 A[Opt in] --> B[Removable liner]
 B --> C[Isolated research recorder]
 C --> D{Contact and signal quality}
 E[Motion and task timing] --> D
 D -->|Poor| F[Abstain]
 D -->|Adequate| G[Local response estimate]
 G --> H[Research feedback only]
~~~

Keep structural clamping separate from contact pressure. Compare upper and posterior skin contacts against a professionally fitted research array. A qualified electrophysiology team must establish the recording, reference and bias arrangement. The diagram specifies no channel count. Keep the first recorder external to avoid adding weight before signal quality is established. This research fixture is separate from P1's onboard computing requirement.

For a later wearable, assess a low-noise differential front end near the liner, digitization, synchronized timestamps and local processing. Compare noise with the radio, speaker, display and switching supplies active individually. Budget mass, heat, cleaning, sweat resistance and skin compatibility before changing the shell.

## Evidence gates

1. Use an inert liner on headforms first. Record displacement after refitting, pressure distribution and ear clearance. Evaluate electronics separately with a signal simulator. Check for stimulus-synchronized electrical leakage with no person attached.
2. For human research require appropriate ethics review, informed consent, qualified supervision and approved isolated recording equipment. Start with a known auditory response and independent reference recording. A response to sound does not establish voluntary control.
3. Compare quiet, blinking, jaw movement, speech and walking. Include silent catch trials and shuffled timing. Compare EEG against motion-only and muscle-artifact baselines. Separate entire sessions and participants when evaluating generalization.
4. Report usable minutes, contact dropouts, response consistency, false triggers per hour, missed selections, latency and discomfort. Predefine success criteria with the research team. Stop if the result disappears after refitting or can be explained by artifacts.
5. Only then consider an optional low-consequence selection task with explicit confirmation. Retain touch and voice. Never use inferred mental state as authorization or an optical safety control.

## Privacy and OS boundary

Default off with a physical disconnect, visible recording state and local processing. Treat raw signals, derived features and calibration profiles as sensitive. Require separate consent and retention limits for research storage. Keep participant data out of GitHub. Apps should receive only an expressly enabled event with expiry and an abstain state. No background attention scoring, diagnosis or sharing with advertisers.

[Vision](vision-roadmap.md) · [Comfort protocol](../engineering/prototype-1/comfort.md) · [Privacy](../engineering/prototype-1/privacy-model.md)

# AI and interaction model

## Intended loop

1. **Notice:** the device estimates the wearer’s current context from permitted inputs such as head pose, camera imagery, location, and explicit user input.
2. **Understand:** ARIS identifies the likely task or object and checks whether the wearer has asked for help.
3. **Respond:** the interface places a concise answer or action near the relevant part of the scene.
4. **Refine:** voice, a physical control, gesture, or gaze can expand, correct, dismiss, or complete the result.

This is a product interaction model, not a claim that all sensing or AI can run on the thin wearable itself. Compute placement and the division between on-device and companion processing are open engineering decisions.

## Interaction examples from the references

- **Looking at a place:** show a route or a small destination label; keep the main scene clear.
- **Looking at an object or meal:** offer identification and a compact detail card; make health or safety warnings explicit and explain their source.
- **Communicating:** show a short message preview and an easy reply path; avoid a large keyboard unless the wearer deliberately enters text mode.
- **Asking the assistant:** allow voice-first questions with a visible indication when listening is active; show the answer spatially only when placement helps.

## AI experience requirements

- Responses should be fast enough to feel connected to the wearer’s action.
- Uncertain recognition should be presented as uncertain, with a simple way to correct it.
- The wearer should be able to dismiss, pause, or disable context features.
- The interface should explain consequential AI actions before carrying them out.
- Private context should be processed and retained only as needed for the task.

## Product scope

The shared ARIS discussion identifies a full operating system as a major undertaking. A practical first milestone is to validate a narrow experience stack: core spatial UI, reliable sensing/input, a useful assistant loop, and a small number of polished scenarios. A broad platform can follow once the experience works consistently.

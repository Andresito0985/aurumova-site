# `inyectables-metabolicos/`

**Compliance-sensitive folder.** Only abstract imagery belongs here. **No syringe focal photography**, no medication packaging, no "diet shot" framing.

## Slots

### `abstract-pulse.jpg`
- **Aspect**: 4 / 5 portrait.
- **Min size**: 1600 × 2000 px.
- **Subject**: abstract wellness / pulse motif — could be a soft cream / graphite gradient with subtle gold accents, an abstract waveform sculpture, or anonymous detail of clinical hands in soft focus. **The image must NOT lead with a syringe, an ampule, a vial label, or a needle.**
- **Use**: `/inyectables-metabolicos` hero (future refactor of `InyectablesPage.tsx`).
- **Compliance**:
  - No syringe in the dominant 30% of the frame.
  - No medication packaging or brand-name vials.
  - No diet-shot weight-loss framing.
  - FDA-compounded-medications disclosure copy stays adjacent to this image.
- **Registry key**: `officialVisualAssets.services.inyectablesMetabolicos.abstractPulse`.

If no abstract image is available, the slot stays `null` and the page falls back to the SVG `pulse` motif from `components/services/ServiceMotif.tsx`.

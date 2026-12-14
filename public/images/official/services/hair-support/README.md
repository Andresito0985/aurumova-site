# `hair-support/`

**Compliance-sensitive folder.** Abstract imagery only. **No before/after hair-loss photos. No growth-promise framing. No model-hair "transformation" shots.**

## Slots

### `abstract-hair.jpg`
- **Aspect**: 4 / 5 portrait.
- **Min size**: 1600 × 2000 px.
- **Subject**: abstract strand / wave composition — could be styled fibers on a cream surface, a brush-and-scalp anonymous detail, or a stylized wave still-life. Editorial restraint.
- **Use**: `/hair-support` hero (future refactor of `HairSupportPage.tsx`).
- **Compliance**:
  - No before/after hair-loss imagery.
  - No promised regrowth percentages.
  - No celebrity hair imagery.
  - "Apoyo orientativo · según evaluación" copy stays adjacent.
- **Registry key**: `officialVisualAssets.services.hairSupport.abstractHair`.

If no abstract image is available, the slot stays `null` and the page falls back to the SVG `hair` motif from `components/services/ServiceMotif.tsx`.

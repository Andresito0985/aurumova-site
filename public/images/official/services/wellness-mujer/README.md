# `wellness-mujer/`

**Compliance-sensitive folder.** Only abstract wellness imagery. **No body-ideal imagery**, **no fitness-model framing**, **no fertility / hormone-cure imagery**.

## Slots

### `abstract-wellness.jpg`
- **Aspect**: 4 / 5 portrait.
- **Min size**: 1600 × 2000 px.
- **Subject**: abstract editorial composition — cream gradient with gold accents, a soft floral or organic still-life, a hand with a pen on a clinic notebook, an anonymous detail. **No body shots. No fitness model. No before/after.**
- **Use**: `/wellness-mujer` hero (future refactor of `WellnessMujerPage.tsx`).
- **Compliance**: No fertility-cure framing. No hormone-as-cure claims. Editorial restraint only.
- **Registry key**: `officialVisualAssets.services.wellnessMujer.abstractWellness`.

If no abstract image is available, the slot stays `null` and the page falls back to the SVG `wellness` motif from `components/services/ServiceMotif.tsx`.

# `public/images/official/team/`

Provider and team portraits. **Every photo here requires signed consent from the depicted professional for website usage.**

## Slots

### `provider-portrait.jpg`
- **Aspect**: 4 / 5 portrait.
- **Min size**: 1600 × 2000 px.
- **Subject**: clinical attire, neutral or cream background, soft daylight. Calm, professional posture. Avoid clinical equipment in the frame unless intentional.
- **Use**: `/sobre-nosotros` TeamSection · footer trust strip (future, optional) · home consultation moment (future, optional).
- **Compliance**:
  - Signed model release / consent on file for website usage.
  - Credentials and titles displayed in copy must match what the provider has authorized.
  - Do NOT add a name, title, license number, or specialty to the image's `alt` text unless explicitly approved — generic alt text ("Equipo clínico de Aurum Nova Wellness Clinic.") is the safer default.
- **Registry key**: `officialVisualAssets.team.providerPortrait`.

## Multiple providers

If multiple provider photos exist later, register them as `providerPortrait1`, `providerPortrait2`, … in `content/official-visual-assets.ts`. Update the `TeamSection` consumer accordingly. Do **not** introduce stock-looking placeholders for absent team members — the registry stays `null` until a real photo exists.

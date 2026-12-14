# `laser-diodo/`

Existing approved assets already live under `public/images/laser/` and are wired via `content/laser-visuals.ts`. The slots here are for the centralized registry — drop the same approved files into `public/images/official/services/laser-diodo/` (or symlink) when migrating to the official registry.

## Slots

### `machine.jpg`
- **Aspect**: 21 / 9 hero-wide or 16 / 10.
- **Min size**: 1920 × 1200 px.
- **Subject**: the diode laser equipment in the treatment room. Editorial framing — equipment is the subject, not a patient.
- **Use**: `LaserHero` visual slot (future replacement of current `laser-visuals.ts` flow) · `LaserTechnologyShowcase` large editorial moment.
- **Compliance**: No patient in frame. No brand logos in dominant position.
- **Registry key**: `officialVisualAssets.services.laserDiodo.machine`.

### `handpiece.jpg`
- **Aspect**: 4 / 3 landscape.
- **Min size**: 1600 × 1200 px.
- **Subject**: handpiece close-up, ideally with the contact-cooling tip visible. Glove acceptable; no patient skin in close focus that could read as before/after framing.
- **Use**: `LaserTechnologyShowcase` secondary frame · `LaserCoolingComfort` visual slot.
- **Compliance**: Never combine this image with "indoloro" / "sin dolor" copy.
- **Registry key**: `officialVisualAssets.services.laserDiodo.handpiece`.

### `room.jpg`
- **Aspect**: 4 / 3 landscape.
- **Min size**: 1600 × 1200 px.
- **Subject**: treatment room ambient, warm clinical lighting. No patient.
- **Use**: `LaserHero` visual slot (alternate) · `LaserTechnologyShowcase` secondary frame.
- **Compliance**: No before/after marketing framing.
- **Registry key**: `officialVisualAssets.services.laserDiodo.room`.

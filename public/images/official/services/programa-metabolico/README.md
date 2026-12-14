# `programa-metabolico/`

## Slots

### `consultation.jpg`
- **Aspect**: 4 / 5 portrait.
- **Min size**: 1600 × 2000 px.
- **Subject**: clean consultation room, warm light. No patient face. Optionally a clinician hand with notes / tablet — anonymous.
- **Use**: `MetabolicHero` visual slot (future replacement for `DeviceDashboardMockup`); `/servicios` featured-card header strip (future).
- **Compliance**: No weight-loss before/after framing. No diet-shot iconography.
- **Registry key**: `officialVisualAssets.services.programaMetabolico.consultation`.

### `dashboard.png`
- **Aspect**: 16 / 10 landscape preferred.
- **Min size**: 1920 × 1200 px.
- **Subject**: a real Aurum Nova patient dashboard (anonymized) **OR** a styled mockup of the official dashboard interface. Numeric values must be illustrative — never imply guaranteed outcomes.
- **Use**: future `MetabolicDashboardSection` replacement of the `DeviceDashboardMockup` primitive.
- **Compliance**: Anonymize every patient identifier. Show no real medication names.
- **Registry key**: `officialVisualAssets.services.programaMetabolico.dashboard`.

### `lab-order.png`
- **Aspect**: 4 / 5 portrait preferred.
- **Min size**: 1600 × 2000 px.
- **Subject**: editorial mockup of a metabolic lab order or panel summary. Use Aurum Nova's own branding — **no third-party lab company logos**.
- **Use**: future `MetabolicLabRequisition` component.
- **Compliance**: No real patient name, MRN, DOB, or date of service. Use placeholder fields ("Nombre · ___").
- **Registry key**: `officialVisualAssets.services.programaMetabolico.labOrder`.

### `cgm.jpg`
- **Aspect**: 1 / 1 square preferred.
- **Min size**: 1400 × 1400 px.
- **Subject**: a CGM (continuous glucose monitor) sensor on a person's upper arm. Anonymous — frame the arm only, no face, no identifying tattoos.
- **Use**: `MetabolicGlucoseMonitoring` — paired with or complementing the `ClinicalMetricGraph` curve.
- **Compliance**: **Never imply CGM diagnoses diabetes** in any caption near this image. Keep the "patrones de glucosa · en pacientes seleccionados" framing. Show no device brand label or use a generic device.
- **Registry key**: `officialVisualAssets.services.programaMetabolico.cgm`.

# ChatGPT Attachments in Exact

## Rough

- Starting fresh Exact port of `rnmotion.dev`'s `chatgpt-attachments` demo with iPhone Duo support matching the attached ChatGPT Duo recording.

## Lean in

- Exact's built-in `KeysCoverIOS` (LLP 1021 §5.4) allows a glass-invoked content `popover="auto"` to render over the live software keyboard while keeping the composer focused.
- Exact's `@exact/photos` and `@exact/camera` packages plus `sharedElement=` flights and `-exact-layout-transition` springs provide native primitives for the entire attachment flow.

## Needed

- Verify empirically on iPhone 18 Pro and iPhone Duo simulators: `KeysCoverIOS` with docked and split keyboards, Liquid Glass morphing panel geometry, `@exact/photos` grid + `sharedElement` flights into the rising composer strip, and `@exact/camera` viewfinder + simulator fallback.

## Checkpoints

- 2026-12-05: Scaffolded project, pinned `EXACT2_COMMIT` (`50c1d71c4c`), wired `@exact/photos`, `@exact/camera`, `@exact/media-capture`, migrated measured `rnmotion.dev` tokens and SVG icons into `app.forma`.

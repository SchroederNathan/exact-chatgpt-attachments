# ChatGPT Attachments (Exact)

Exact port of [`rnmotion.dev`'s ChatGPT attachment menu](https://github.com/SchroederNathan/react-native-motion/tree/main/apps/expo/components/animations/chatgpt-attachments) with adaptive iPhone and iPhone Duo support.

## Highlights

- Continuous Liquid Glass attachment popover (`+` circle well, 5-row menu, 3-column `@exact/photos` picker, and `@exact/camera` viewfinder) over the live iOS software keyboard (`KeysCoverIOS`).
- Shared-element image flights (`sharedElement`) from the photo grid and camera viewfinder into a rising composer attachment strip.
- Native `glassGroup` controls (`<`, crossfading `All Photos` / `Add N photos` capsule, camera shutter, and unfolding `Flip` / `Flash` buttons).
- Adaptive layout across iPhone, iPhone Duo folded, iPhone Duo unfolded split-pane, book fold, and laptop fold.

## Run locally

This project pins `expo/exact` at the commit recorded in [`EXACT2_COMMIT`](EXACT2_COMMIT).

```bash
bun exact.mjs web
bun exact.mjs ios
bun exact.mjs verify web
bun exact.mjs verify ios
```

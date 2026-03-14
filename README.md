# 3D Whale Pet Chrome Extension

A simple Chrome extension that adds a local 3D whale pet to every page.

## Features

- Loads a local 3D whale model from your extension assets
- Follows your cursor slowly with trailing motion
- Stays offset from the cursor so it does not cover the pointer
- Left click toggles a paused/grounded pose
- Right click triggers a brief spray effect, then hides the whale for 3 seconds
- Toggle on/off from extension popup

## Load in Chrome

1. Open `chrome://extensions`.
2. Turn on **Developer mode** (top-right).
3. Click **Load unpacked**.
4. Select this folder: `pet-extension`.

## Use

- Open any site and move your cursor to guide the whale.
- Click extension icon and toggle **Enable pet**.
- **Left click** the whale to pause or resume following.
- **Right click** the whale to trigger the spray-and-hide interaction.
- If a tab does not update instantly, refresh that tab.

## Files

- `manifest.json` – extension configuration (MV3)
- `content.js` – injects and animates the whale pet
- `whale3d.js` – local Three.js scene setup and glTF loading
- `styles.css` – whale overlay styling + effects
- `popup.html` / `popup.js` – on/off toggle

## 3D model placement

If you want to use a local 3D whale model, put it here:

- [assets/models/whale.glb](assets/models/whale.glb)

If your model uses separate textures, place them here:

- [assets/textures](assets/textures)

Preferred format is a single `.glb` file because it is easiest to wire into the extension.

For a folder-based `.gltf` model like yours, keep the files together in this structure:

- [assets/models/whale/scene.gltf](assets/models/whale/scene.gltf)
- [assets/models/whale/scene.bin](assets/models/whale/scene.bin)
- [assets/models/whale/textures](assets/models/whale/textures)

Copy your full `textures` folder into [assets/models/whale](assets/models/whale) so the relative paths inside `scene.gltf` still work.

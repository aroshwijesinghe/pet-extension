# Whale Pet

A stress-free Chrome extension that draws an animated whale on every page and lets it follow your cursor.

![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![Chrome](https://img.shields.io/badge/Chrome-Manifest%20V3-4285F4?logo=googlechrome&logoColor=white)
![SVG](https://img.shields.io/badge/SVG-inline-FFB13B?logo=svg&logoColor=black)
![License](https://img.shields.io/badge/license-MIT-brightgreen)

**Author:** [Arosh Wijesinghe](https://github.com/aroshwijesinghe) — AI undergraduate, University of Moratuwa.

## What it does

Whale Pet (v2.0.0) is a Manifest V3 extension made of plain files. A content script injects a fixed overlay on each page: an inline SVG whale that eases toward the mouse, flips to face the cursor, and stays offset from the pointer. CSS drives the idle bob, tail wag, jump, and blowhole spray. The toolbar popup stores an enable preference in `chrome.storage.sync`.

## Features

- Slow trailing follow, with a small dead zone so the whale does not jitter on tiny mouse moves
- Sits up and to the side of the cursor, clear of the pointer
- Flips horizontally to face the direction of the pointer
- Idle motion: body bob, wagging tail, and a blinking blowhole
- Left click plays a jump
- Right click sprays from the blowhole, then hides the whale for about three seconds
- Hovering the whale pauses following until the pointer leaves
- Popup **Enabled** checkbox that saves `whaleEnabled` with Chrome sync storage

The content script does not read `whaleEnabled` yet, so the whale still appears on every page the extension matches (`<all_urls>`).

## Tech stack

Vanilla JavaScript, inline SVG, and CSS animations. Chrome Extension Manifest V3, with the `storage` permission and a content script that runs at `document_idle`. The whale is the inline SVG in `content.js`, and the extension loads as unpacked files.

## Getting started

You need a recent desktop Chrome, or another Chromium browser that can load unpacked Manifest V3 extensions.

```bash
git clone https://github.com/aroshwijesinghe/pet-extension.git
cd pet-extension
```

1. Open `chrome://extensions`.
2. Turn on **Developer mode** (top-right).
3. Click **Load unpacked**.
4. Select this folder (`pet-extension`).
5. Open any site. Refresh a tab that was already open so the content script runs.

## Use

- Move the cursor to guide the whale.
- **Left click** the whale to make it jump.
- **Right click** the whale for the spray-and-hide interaction.
- Hover the whale to pause following.
- Open the toolbar popup to view or change the **Enabled** checkbox.

## Project structure

```
pet-extension/
├── manifest.json   # Extension config (Manifest V3, v2.0.0)
├── content.js      # Injects the SVG whale and runs the follow loop
├── styles.css      # Overlay layout plus bob, tail, jump, and spray
├── popup.html      # Toolbar popup
├── popup.js        # Reads and writes whaleEnabled
├── README.md
└── LICENSE
```

## License

Released under the [MIT License](LICENSE). Copyright (c) 2026 Arosh Wijesinghe.

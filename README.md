# Websid

> *Not a typo for "website" — it's a **Web SID** player & viewer.*

**Websid** is an offline-ready Progressive Web App (PWA) for playing, inspecting, and visualizing Commodore 64 **`.sid`** chiptune files directly in your browser.

---

## Why the Name "Websid"?

1. **The Bait:** At first glance, **"Websid"** looks like a misspelling of **"Website"** — you click expecting a normal webpage, and suddenly you're listening to 8-bit Commodore 64 music.
2. **The Tech:** **SID** stands for **Sound Interface Device** (the legendary MOS 6581/8580 sound chip inside the Commodore 64), and **Web** means the entire 6502 CPU and SID chip emulation runs natively in your browser with zero plugins or servers required.

---

## Features

- **Native `.sid` Playback:** Emulates Commodore 64 `PSID` and `RSID` tunes right inside the browser using the Web Audio API.
- **Header & Subtune Viewer:** Reads track metadata (title, author, release info) and lets you switch between multiple subtunes in a single `.sid` file.
- **Live Audio & Chip Visualization:** Real-time visual feedback for the SID chip's voices and waveforms.
- **Installable PWA:** Works offline and runs in fullscreen on mobile, tablet, and desktop.

---

## Getting Started

1. Open **[Websid](https://github.io)** in your browser.
2. Load any `.sid` file (or try a built-in demo tune).
3. *(Optional)* Tap **Install** in your browser's address bar to add **Websid** to your home screen as a standalone fullscreen app.

---

Made by [@niklas-h1y](https://github.com)


## Playback engine and offline cache

Websid uses **libsidplayfp-wasm 1.1.1** (SIDLite engine) for C64/SID emulation and streams its rendered PCM through the Web Audio API. The PWA service worker pre-caches the pinned JavaScript and WebAssembly engine assets when online, then caches any missed assets on first use so playback can work offline afterwards.

The playback engine is distributed under **GPL-2.0-or-later**. Its upstream package includes the GPL license, third-party notices, modifications record, and complete corresponding source archive: [libsidplayfp-wasm 1.1.1](https://www.npmjs.com/package/libsidplayfp-wasm) · [upstream source](https://github.com/chrisgleissner/libsidplayfp-wasm).

Some interrupt-driven PSID tunes and RSID tunes require authentic C64 KERNAL, BASIC, and character-generator ROM images. Those copyrighted ROMs are not bundled; the player will report when a tune appears to produce no audio for this reason.

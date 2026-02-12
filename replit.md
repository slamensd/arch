# Daikin Applied - Digital Experience Architecture

## Overview
Interactive SVG-based architecture diagram for the Daikin Applied digital experience platform. Built as an embeddable widget using React + Vite, designed to be embedded in Sitecore XM Cloud or any HTML page via a script tag.

## Project Structure
- `src/DaikinArchitectureExplorer.jsx` - Main architecture diagram component with all data, rendering, and interaction logic
- `src/widget.jsx` - Widget entry point with auto-mount, MutationObserver, SPA navigation support, and window.DaikinArchitecture API
- `src/App.jsx` - Root app wrapper (used in dev mode)
- `src/App.css` / `src/index.css` - Global styles (dev mode)
- `vite.config.js` - Vite config: dev server (port 5000) + IIFE library build + copies demo.html to dist
- `server.js` - Express server serving the built widget JS with CORS headers (Replit deployment)
- `vercel.json` - Vercel deployment config: static output from dist/ with CORS headers
- `public/demo.html` - Demo page showing embed instructions and live preview
- `dist/daikin-architecture.js` - Built widget bundle (single file, includes React)
- `dist/index.html` - Demo page copied into dist for Vercel static hosting

## Tech Stack
- React 19 + Vite (IIFE library build)
- Express (Replit production server with CORS)
- Vercel (static hosting option)

## Running
- Dev mode: `npm run dev` (Vite dev server, port 5000)
- Production (Replit): `npm run start` (builds then serves via Express on port 5000)
- Build only: `npm run build` (outputs dist/daikin-architecture.js + dist/index.html)

## Deployment
- **Replit**: Published at https://system-visualize.replit.app - uses Express server
- **Vercel**: Connect GitHub repo, Vercel uses vercel.json config to build and serve dist/ as static files
- Widget JS served at `/daikin-architecture.js` (Vercel) or `/dist/daikin-architecture.js` (Replit)

## Embedding
Single script tag - creates its own container div automatically:
```html
<script src="https://your-vercel-app.vercel.app/daikin-architecture.js"></script>
```

Or with a custom container:
```html
<div id="daikin-architecture" style="width: 100%; height: 700px;"></div>
<script src="https://your-vercel-app.vercel.app/daikin-architecture.js"></script>
```

## Features
- Interactive SVG architecture diagram with 7 grouped layers
- Click nodes/edges to see metadata in detail panel
- Trace mode for multi-hop connection exploration
- Pan (drag) and zoom (scroll wheel) canvas navigation
- Color-coded edge types with legend
- Self-contained single script tag embed (auto-creates container div)
- Respects container dimensions (not full viewport)
- MutationObserver for delayed DOM / SPA navigation support
- History API interception for Next.js client-side navigation
- Idempotent loading guard (safe to include multiple times)
- Manual mount/unmount/destroy API: `DaikinArchitecture.mount('#selector')`

## CSP Note
The embedding site must allow the widget's domain in its Content Security Policy `script-src` directive. The icreon.com site CSP whitelists specific domains - Vercel domains (*.vercel.app) need to be added, or the JS file should be hosted on an already-whitelisted domain.

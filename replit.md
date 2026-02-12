# Daikin Applied - Digital Experience Architecture

## Overview
Interactive SVG-based architecture diagram for the Daikin Applied digital experience platform. Built as an embeddable widget using React + Vite, designed to be embedded in Sitecore XM Cloud or any HTML page via a script tag.

## Project Structure
- `src/DaikinArchitectureExplorer.jsx` - Main architecture diagram component with all data, rendering, and interaction logic
- `src/widget.jsx` - Widget entry point that auto-mounts to #daikin-architecture and exposes window.DaikinArchitecture.mount() API
- `src/App.jsx` - Root app wrapper (used in dev mode)
- `src/App.css` / `src/index.css` - Global styles (dev mode)
- `vite.config.js` - Vite config: dev server (port 5000) + IIFE library build
- `server.js` - Express server serving the built widget JS with CORS headers
- `public/demo.html` - Demo page showing embed instructions and live preview
- `dist/daikin-architecture.js` - Built widget bundle (single file, includes React)

## Tech Stack
- React 19 + Vite (IIFE library build)
- Express (production server with CORS)

## Running
- Dev mode: `npm run dev` (Vite dev server, port 5000)
- Production: `npm run start` (builds then serves via Express on port 5000)
- Build only: `npm run build` (outputs dist/daikin-architecture.js)

## Embedding
Add to any HTML page or Sitecore XM Cloud component:
```html
<div id="daikin-architecture" style="width: 100%; height: 700px;"></div>
<script src="https://<your-domain>/dist/daikin-architecture.js"></script>
```

## Features
- Interactive SVG architecture diagram with 7 grouped layers
- Click nodes/edges to see metadata in detail panel
- Trace mode for multi-hop connection exploration
- Pan (drag) and zoom (scroll wheel) canvas navigation
- Color-coded edge types with legend
- Embeddable as a single script tag
- Respects container dimensions (not full viewport)
- Manual mount API: `DaikinArchitecture.mount('#selector')`

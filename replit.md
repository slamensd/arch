# Daikin Applied - Digital Experience Architecture

## Overview
Interactive SVG-based architecture diagram for the Daikin Applied digital experience platform. Built with React + Vite.

## Project Structure
- `src/DaikinArchitectureExplorer.jsx` - Main architecture diagram component with all data, rendering, and interaction logic
- `src/App.jsx` - Root app wrapper
- `src/App.css` / `src/index.css` - Global styles
- `vite.config.js` - Vite config (port 5000, all hosts allowed)

## Tech Stack
- React 19 + Vite
- No additional dependencies beyond default Vite React template

## Running
- Dev server: `npm run dev` (port 5000)

## Features
- Interactive SVG architecture diagram with 7 grouped layers
- Click nodes/edges to see metadata in detail panel
- Trace mode for multi-hop connection exploration
- Pan (drag) and zoom (scroll wheel) canvas navigation
- Color-coded edge types with legend

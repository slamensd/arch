import React from 'react';
import { createRoot } from 'react-dom/client';
import DaikinArchitectureExplorer from './DaikinArchitectureExplorer';

function mount(elementOrSelector) {
  let container;
  if (typeof elementOrSelector === 'string') {
    container = document.querySelector(elementOrSelector);
  } else {
    container = elementOrSelector;
  }
  if (!container) {
    console.error('[DaikinArchitecture] Mount target not found:', elementOrSelector);
    return;
  }
  const root = createRoot(container);
  root.render(
    <React.StrictMode>
      <DaikinArchitectureExplorer />
    </React.StrictMode>
  );
  return root;
}

(function autoMount() {
  const target = document.getElementById('daikin-architecture');
  if (target) {
    mount(target);
  }
})();

if (typeof window !== 'undefined') {
  window.DaikinArchitecture = { mount };
}

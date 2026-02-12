import React from 'react';
import { createRoot } from 'react-dom/client';
import DaikinArchitectureExplorer from './DaikinArchitectureExplorer';

if (typeof window !== 'undefined' && !window.__DAIKIN_ARCH_LOADED__) {
  window.__DAIKIN_ARCH_LOADED__ = true;

  var _roots = new Map();
  var _observer = null;
  var _origPushState = history.pushState;
  var _origReplaceState = history.replaceState;

  function mount(elementOrSelector) {
    var container;
    if (typeof elementOrSelector === 'string') {
      container = document.querySelector(elementOrSelector);
    } else {
      container = elementOrSelector;
    }
    if (!container) {
      console.warn('[DaikinArchitecture] Mount target not found:', elementOrSelector);
      return null;
    }
    if (_roots.has(container)) {
      return _roots.get(container);
    }
    var root = createRoot(container);
    root.render(
      React.createElement(
        React.StrictMode,
        null,
        React.createElement(DaikinArchitectureExplorer)
      )
    );
    _roots.set(container, root);
    return root;
  }

  function unmount(elementOrSelector) {
    var container;
    if (typeof elementOrSelector === 'string') {
      container = document.querySelector(elementOrSelector);
    } else {
      container = elementOrSelector;
    }
    if (container && _roots.has(container)) {
      _roots.get(container).unmount();
      _roots.delete(container);
    }
  }

  function destroy() {
    _roots.forEach(function (root) {
      root.unmount();
    });
    _roots.clear();
    if (_observer) {
      _observer.disconnect();
      _observer = null;
    }
    history.pushState = _origPushState;
    history.replaceState = _origReplaceState;
    window.__DAIKIN_ARCH_LOADED__ = false;
  }

  function ensureContainer() {
    var target = document.getElementById('daikin-architecture');
    if (!target) {
      var currentScript = document.currentScript;
      if (currentScript && currentScript.parentNode) {
        target = document.createElement('div');
        target.id = 'daikin-architecture';
        target.style.width = '100%';
        target.style.height = '700px';
        currentScript.parentNode.insertBefore(target, currentScript);
      }
    }
    return target;
  }

  function tryAutoMount() {
    var target = ensureContainer();
    if (target && !_roots.has(target)) {
      mount(target);
    }
  }

  tryAutoMount();

  _observer = new MutationObserver(function () {
    tryAutoMount();
  });
  _observer.observe(document.body || document.documentElement, {
    childList: true,
    subtree: true,
  });

  history.pushState = function () {
    _origPushState.apply(this, arguments);
    setTimeout(tryAutoMount, 0);
  };
  history.replaceState = function () {
    _origReplaceState.apply(this, arguments);
    setTimeout(tryAutoMount, 0);
  };
  window.addEventListener('popstate', function () {
    setTimeout(tryAutoMount, 0);
  });

  window.DaikinArchitecture = {
    mount: mount,
    unmount: unmount,
    destroy: destroy,
  };
}

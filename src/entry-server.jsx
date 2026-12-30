import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

export function render(pathname) {
  const previousWindow = globalThis.window;

  globalThis.window = {
    location: { pathname },
    localStorage: {
      getItem: () => null,
    },
  };

  try {
    return renderToString(React.createElement(App));
  } finally {
    if (previousWindow === undefined) {
      delete globalThis.window;
    } else {
      globalThis.window = previousWindow;
    }
  }
}

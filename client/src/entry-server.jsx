import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { STATIC_ROUTES, getRouteMeta } from './routeMeta.js';

export function renderRoute(pathname) {
  const html = renderToString(<App initialPath={pathname} />);
  const meta = getRouteMeta(pathname);
  return { html, meta };
}

export { STATIC_ROUTES, getRouteMeta };

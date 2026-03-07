
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: 'https://wako8511.github.io/RickandMorthy/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "redirectTo": "/RickandMorthy/characters",
    "route": "/RickandMorthy"
  },
  {
    "renderMode": 2,
    "route": "/RickandMorthy/characters"
  },
  {
    "renderMode": 2,
    "redirectTo": "/RickandMorthy/characters",
    "route": "/RickandMorthy/Characters"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 1500, hash: 'caae8931f497f10e2827a576286298707ced239a143ab5c6f56f1686a774d5e6', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 991, hash: '092034d766500948b5862edc91aebe47d14d2d091e6dd873fa21e4259c7559fe', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'characters/index.html': {size: 24359, hash: '06baf5c679170cb9bc00f7ff0732fe6f44247c3820f4667be38b2225d0208439', text: () => import('./assets-chunks/characters_index_html.mjs').then(m => m.default)},
    'styles-XW5S7IIA.css': {size: 3632, hash: 'WWxHClQ2hrE', text: () => import('./assets-chunks/styles-XW5S7IIA_css.mjs').then(m => m.default)}
  },
};

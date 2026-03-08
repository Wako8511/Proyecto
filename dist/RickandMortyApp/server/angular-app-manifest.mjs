
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/Proyecto/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/Proyecto"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 449, hash: '1e6b43a9008931da666637b5da3048e18753cbb1f82bd6fa6b07ce2bcfd06a3b', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 962, hash: 'a23735c1c6be14cc40882ef86f8651a855e7030c72905440ab281b6c52a6a7a0', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 21568, hash: '795be99a7915b6287af55c30c74d71d0c64e70090334a5dabafc826e90bd7733', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-5INURTSO.css': {size: 0, hash: 'menYUTfbRu8', text: () => import('./assets-chunks/styles-5INURTSO_css.mjs').then(m => m.default)}
  },
};

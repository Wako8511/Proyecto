
export default {
  basePath: 'https://wako8511.github.io/RickandMorthy',
  allowedHosts: [],
  supportedLocales: {
  "en-US": ""
},
  entryPoints: {
    '': () => import('./main.server.mjs')
  },
};

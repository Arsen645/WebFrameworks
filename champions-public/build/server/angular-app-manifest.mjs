
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  baseHref: "/",
  criticalCssPlans: [[1,"/styles.css",0,[],[],[]]],
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    "index.csr.html": {size: 626, hash: "08d97cc96210069c", text: () => import("./assets-chunks/index.csr.html.mjs").then(m => m.default)},
    "index.server.html": {size: 1139, hash: "0038af5ad98d25a7", text: () => import("./assets-chunks/index.server.html.mjs").then(m => m.default)},
    "index.html": {size: 912, hash: "40603637bbe9dd27", text: () => import("./assets-chunks/index.html.mjs").then(m => m.default)}
  },
};

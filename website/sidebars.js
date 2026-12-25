// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docsSidebar: [
    'intro',
    {
      type: 'doc',
      id: 'usage/index',
      label: '使い方ガイド',
    },
    // 規約類はバージョン単位(docs/v{N}/)で管理する
    {
      type: 'category',
      label: '規約 (v2)',
      collapsed: false,
      items: ['v2/terms', 'v2/privacy'],
    },
    {
      type: 'category',
      label: 'インフラ(運用者向け)',
      collapsed: false,
      items: ['infra/index', 'infra/k8s-build', 'infra/k8s-pitfalls'],
    },
  ],
};

export default sidebars;

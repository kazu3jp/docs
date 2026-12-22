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
    {
      type: 'category',
      label: 'launchs(v2)',
      collapsed: false,
      items: ['v2/terms', 'v2/privacy'],
    },
  ],
};

export default sidebars;

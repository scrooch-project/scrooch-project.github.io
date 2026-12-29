const sidebars = {
  tutorialSidebar: [
    'index',
    'what-is-scrooch',
    {
      type: 'category',
      label: 'Scrooch',
      collapsed: false,
      items: [
        {
          type: 'category',
          label: 'Getting Started',
          collapsed: false,
          link: {
            type: 'doc',
            id: 'getting-started/index',
          },
          items: [
            'getting-started/create-your-mod-repository',
            'getting-started/enable-github-pages',
            'getting-started/replace-icons-and-assets',
            'getting-started/change-prompts',
            'getting-started/customize-featured-projects',
            'getting-started/edit-footer-links',
            'getting-started/beginner-tips',
          ],
        },
        'All-Scrooch-Mods-I-found',
      ],
    },
    {
      type: 'category',
      label: 'Addons',
      collapsed: false,
      items: [
        'Addons',
        'What-are-addons',
        'changeButton.js',
        'theme.js',
        'home.js',
        'default.js',
        'moreNames',
        'tidyui.js',
      ],
    },
    {
  type: 'link',
  label: 'Scrooch 2',
  href: '/scrooch-2',
},
  ],
};

module.exports = sidebars;

const config = {
  title: 'Scrooch Documentation',
  tagline: 'Everything you need to know about Scrooch',

  favicon: 'https://scrooch.cattymod.app/assets/scrooch-icon-B9HY2QD5.png',

  url: 'https://scrooch.cattymod.app',
  baseUrl: '/',

  organizationName: 'scrooch-project',
  projectName: 'scrooch-docs',

  onBrokenLinks: 'warn',

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: 'docs',
          sidebarPath: './sidebars.js',
          exclude: [
            '_Footer.md',
            '_Sidebar.md',
          ],
        },

        blog: {},

        theme: {
          customCss: './src/css/custom.css',
        },
      },
    ],
  ],

  themeConfig: {
    navbar: {
      title: 'Scrooch',
      logo: {
        alt: 'Scrooch Logo',
        src: 'https://scrooch.cattymod.app/assets/scrooch-icon-B9HY2QD5.png',
        height: 36,
      },
      items: [
        {
          to: '/',
          label: 'Home',
          position: 'left',
        },
        {
          to: '/docs/',
          label: 'Documentation',
          position: 'left',
        },
        {
          to: '/blog',
          label: 'Blog',
          position: 'right',
        },
        {
          href: 'https://github.com/scrooch-project',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },

    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: true,
    },

    footer: {
      style: 'dark',
      copyright: `Copyright © ${new Date().getFullYear()} Scrooch Project.`,
    },
  },
};

module.exports = config;

// @ts-check
// `@type` JSDoc annotations allow IDEs and type-checking tools to autocomplete
// and validate type definitions, making development more robust and scalable.

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'AI-Native Textbook: Physical AI & Humanoid Robotics',
  tagline: 'A unified, AI-authored technical textbook',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://your-username.github.io',
  // Set the /<base>/ pathname under which your site is served
  // For GitHub Pages, this is usually '/<project-name>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  organizationName: 'your-username', // Usually your GitHub org/user name.
  projectName: 'hackathon1', // Usually your repo name.

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ur'],
    localeConfigs: {
      en: {
        label: 'English',
        direction: 'ltr',
      },
      ur: {
        label: 'اردو',
        direction: 'rtl',
      },
    },
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
          routeBasePath: '/docs', // Serve docs under /docs route
        },
        blog: {
          showReadingTime: true,
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/docusaurus-social-card.jpg',
      navbar: {
        title: 'AI-Native Textbook',
        logo: {
          alt: 'Physical AI & Humanoid Robotics',
          src: 'img/logo.svg',
          href: '/', // Link to homepage
          target: '_self',
        },
        items: [
          { to: '/', label: 'Home', position: 'left' },
          {
            type: 'dropdown',
            label: 'Modules',
            position: 'left',
            items: [
              {
                type: 'doc',
                docId: 'module-1-ros2-nervous-system/intro-to-ros2',
                label: 'Module 1: The Robotic Nervous System (ROS 2)',
              },
              {
                type: 'doc',
                docId: 'module-2-digital-twin-simulation/digital-twins-intro',
                label: 'Module 2: The Digital Twin (Gazebo & Unity)',
              },
              {
                type: 'doc',
                docId: 'module-3-ai-robot-brain/index',
                label: 'Module 3: The AI-Robot Brain (NVIDIA Isaac™)',
              },
              {
                type: 'doc',
                docId: 'module-4-vla-physical-ai/index',
                label: 'Module 4: Vision-Language-Action (VLA)',
              },
            ],
          },
          { to: '/docs/module-4-vla-physical-ai/chapter-3-cognitive-planning-capstone-humanoid', label: 'Capstone', position: 'left' },
          {
            type: 'dropdown',
            label: 'Resources',
            position: 'left',
            items: [
              { to: '/docs/intro', label: 'Introduction' },
              { to: '/docs/module-1-ros2-nervous-system/intro-to-ros2', label: 'Getting Started' },
              { to: '/blog', label: 'Blog' },
              { to: '/docs/intro', label: 'Textbook Overview' },
              { to: '/docs/intro', label: 'Course Syllabus' },
              { to: '/docs/intro', label: 'Learning Path' },
            ],
          },
          {
            type: 'localeDropdown',
            position: 'right',
          },
          {
            type: 'search',
            position: 'right',
          },
          {
            href: 'https://github.com/your-username/your-project-name',
            label: 'GitHub',
            position: 'right',
          },
          {
            type: 'html',
            position: 'right',
            value: '<div id="chatbot-toggle" class="chatbot-toggle">💬 Chat</div>',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Textbook',
            items: [
              {
                label: 'Introduction',
                to: '/docs/intro',
              },
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'Stack Overflow',
                href: 'https://stackoverflow.com/questions/tagged/docusaurus',
              },
              {
                label: 'Discord',
                href: 'https://discordapp.com/invite/docusaurus',
              },
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/facebook/docusaurus',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} AI-Native Textbook: Physical AI & Humanoid Robotics. Built with Docusaurus.`,
      },
      prism: {
        theme: require('prism-react-renderer').themes.github,
        darkTheme: require('prism-react-renderer').themes.dracula,
      },
    }),
};

module.exports = config;
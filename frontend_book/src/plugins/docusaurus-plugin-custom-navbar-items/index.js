const path = require('path');

module.exports = function (context, options) {
  return {
    name: 'docusaurus-plugin-custom-navbar-items',
    configureWebpack(config, isServer, utils) {
      return {
        resolve: {
          alias: {
            '@theme/NavbarItem/CustomGlobalChatbotNavbarItem':
              path.resolve(__dirname, '../../theme/NavbarItem/CustomGlobalChatbotNavbarItem'),
          },
        },
      };
    },
    getThemePath() {
      return path.resolve(__dirname, '../../theme');
    },
  };
};
const createExpoWebpackConfigAsync = require('@expo/webpack-config');
const path = require('path');

module.exports = async function (env, argv) {
  const config = await createExpoWebpackConfigAsync(env, argv);

  // Add aliases to resolve React Native web compatibility issues
  config.resolve.alias = {
    ...config.resolve.alias,
    'react-native$': 'react-native-web',
    'react-native/Libraries/Utilities/Platform': 'react-native-web/dist/exports/Platform',
    'react-native/Libraries/ReactNative/BridgelessUIManager': 'react-native-web/dist/exports/UIManager',
    'react-native/Libraries/StyleSheet/processColor': 'react-native-web/dist/exports/processColor',
  };

  // Add fallbacks for Node.js modules
  config.resolve.fallback = {
    ...config.resolve.fallback,
    'crypto': false,
    'stream': false,
    'util': false,
    'buffer': false,
  };

  return config;
}; 
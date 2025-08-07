const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Add resolver configuration for React Native web compatibility
config.resolver.alias = {
  ...config.resolver.alias,
  'react-native$': 'react-native-web',
  'react-native/Libraries/Utilities/Platform': 'react-native-web/dist/exports/Platform',
  'react-native/Libraries/ReactNative/BridgelessUIManager': 'react-native-web/dist/exports/UIManager',
  'react-native/Libraries/StyleSheet/processColor': 'react-native-web/dist/exports/processColor',
};

module.exports = config; 
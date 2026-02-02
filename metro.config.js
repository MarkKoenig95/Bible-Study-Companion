/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 * https://metrobundler.dev/docs/cli/#get-dependencies-entryfile
 * @type {import('@react-native/metro-config').MetroConfig}
 * @format
 */

const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');

module.exports = function (baseConfig) {
  const defaultConfig = mergeConfig(baseConfig, getDefaultConfig(__dirname));
  const {
    resolver: {assetExts, sourceExts},
  } = defaultConfig;

  return mergeConfig(defaultConfig, {
    resolver: {
      sourceExts:
        process.env.MY_APP_MODE === 'mocked'
          ? ['mock.js', ...sourceExts]
          : sourceExts,
    },
  });
};

/** @type {import('jest').Config} */
module.exports = {
  transformIgnorePatterns: [
    'node_modules/(?!(react-native|@react-native|expo|expo-notifications|expo-modules-core|@expo)/)',
  ],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
  globals: {
    __DEV__: true,
  },
};

module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      'nativewind/babel',
      'react-native-reanimated/plugin',
      [
        'module-resolver',
        {
          root: ['./'],
          alias: {
            '@tejj/types': '../../packages/types/src/index.ts',
            '@tejj/utils': '../../packages/utils/src/index.ts',
            '@': './',
          },
        },
      ],
    ],
  };
};

module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],   // Expo kullanıyorsan bu preset
    plugins: [
      'react-native-reanimated/plugin', // 👈 reanimated için şart
    ],
  };
};

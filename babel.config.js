module.exports = function(api) {
  api.cache(true);

  return {
    // Defines the preset environment for React Native/TypeScript compilation
    presets: ['module:metro-react-native-babel-preset'],
    
    // Plugins are used for specific optimizations or features
    plugins: [
      // Required for using the new React/JSX transform (React 17+)
      // This is often included in the metro preset, but explicitly adding ensures compatibility.
      '@babel/plugin-transform-react-jsx', 

      // OPTIONAL: Recommended for clean imports.
      // This plugin allows you to use absolute paths (e.g., import X from 'src/utils/Y') 
      // instead of long relative paths (e.g., import X from '../../utils/Y').
      [
        'module-resolver',
        {
          root: ['./src'],
          alias: {
            '@components': './src/components',
            '@screens': './src/screens',
            '@services': './src/services',
            '@utils': './src/utils',
            '@types': './src/types',
            '@assets': './src/assets',
          },
        },
      ],
      // If you were using reanimated, you would add the plugin here:
      // 'react-native-reanimated/plugin',
    ],
  };
};
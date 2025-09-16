const ReactCompilerConfig = require('./react-compiler.config.js');

module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    ['babel-plugin-react-compiler', ReactCompilerConfig],
    'react-native-worklets/plugin',
  ],
};

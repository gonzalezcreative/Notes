const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Aggressively reduce file watching to prevent EMFILE errors
config.watchFolders = [];
config.resolver.platforms = ['ios', 'android', 'native', 'web'];

// Disable file watching entirely
config.watcher = {
  additionalExts: ['cjs', 'mjs'],
  watchman: false,
  healthCheck: {
    enabled: false,
  },
};

// Reduce the number of workers
config.maxWorkers = 1;

// Disable source maps to reduce file operations
config.serializer = {
  ...config.serializer,
  createModuleIdFactory: () => (path) => {
    return path.replace(__dirname, '').replace(/\\/g, '/');
  },
};

module.exports = config;

const ReactCompilerConfig = {
  // Sources to include for compilation
  sources: (filename) => {
    return filename.includes('src/');
  },
  
  // Compilation mode - start with 'annotation' for gradual adoption
  compilationMode: 'annotation',
  
  // Panic threshold - how to handle compilation errors
  panicThreshold: 'all_errors',
  
  // Enable validation in development
  enableValidation: process.env.NODE_ENV === 'development',
  
  // Target environment
  target: '18',
  
  // Enable experimental features
  enableExperimentalOptimizations: true,
};

module.exports = ReactCompilerConfig;

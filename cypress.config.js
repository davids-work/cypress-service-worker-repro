const { defineConfig } = require('cypress');

module.exports = defineConfig({
  forceHttp1: true,
  e2e: {
    supportFile: false,
  },
});

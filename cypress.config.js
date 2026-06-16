const { defineConfig } = require('cypress');
const axios = require('axios');

module.exports = defineConfig({
  projectId: "wnanfh",

  e2e: {
    setupNodeEvents(on, config) {

      on('task', {

        async login() {
          const response = await axios.post(
            'https://dummyjson.com/auth/login',
            {
              username: 'emilys',
              password: 'emilyspass'
            }
          );

          return response.data;
        }

      });

      return config; // ✅ IMPORTANT (THIS FIXES CLOUD ISSUE)
    },
  },
});
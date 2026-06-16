const { defineConfig } = require('cypress');
const axios = require('axios');   // <- MUST BE HERE

module.exports = defineConfig({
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

    },
  },
});
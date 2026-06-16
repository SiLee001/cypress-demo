Cypress.Commands.add(
  'loginViaTask',
  (username, password) => {

    cy.task('login', {
      username,
      password
    }).then((res) => {

      window.localStorage.setItem(
        'auth_token',
        res.token
      );

    });

  }
);
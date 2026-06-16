describe('Login via Task', () => {

  it('logs in without UI', () => {

    cy.loginViaTask(
      'testuser',
      'testpass'
    );

    cy.visit('https://example.cypress.io');

  });

});
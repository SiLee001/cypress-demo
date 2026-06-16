describe('User List - Intercept Test', () => {
  it('loads mocked users', () => {
    cy.intercept('GET', '/api/users', {
      statusCode: 200,
      body: [
        { id: 1, name: 'Alice' },
        { id: 2, name: 'Bob' }
      ]
    }).as('getUsers');
    cy.visit('http://127.0.0.1:5500/cypress/e2e/index.html');
    cy.wait('@getUsers');
    cy.contains('Alice').should('be.visible');
    cy.contains('Bob').should('be.visible');
  });
});

it('should visit the login page and check the title', () => {

  // Intercept network request
  cy.intercept('GET', 'https://298279967.log.optimizely.com/event*')
    .as('optimizelyEvent');

  // Open the website
  cy.visit('https://the-internet.herokuapp.com/login');

  // Wait for API request to complete
  cy.wait('@optimizelyEvent');

  // Check whether login form is visible
  cy.get('form')
    .should('be.visible');

  // Verify page title
  cy.title()
    .should('include', 'The Internet');

})
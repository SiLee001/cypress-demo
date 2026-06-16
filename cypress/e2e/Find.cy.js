describe('Using find() in Cypress', () => {

  it('Locates child elements inside parent element', () => {

    // Open website
    cy.visit('https://the-internet.herokuapp.com/login')

    cy.wait(2000)

    // Find input fields inside login form
    cy.get('#login')
      .find('input')
      .should('have.length', 2)

    cy.wait(2000)

    // Type username inside form
    cy.get('#login')
      .find('input[name="username"]')
      .type('tomsmith')

    cy.wait(1000)

    // Type password inside form
    cy.get('#login')
      .find('input[name="password"]')
      .type('SuperSecretPassword!')

    cy.wait(1000)

    // Find button inside form and click
    cy.get('#login')
      .find('button')
      .click()

    cy.wait(3000)

    // Verify successful login
    cy.url()
      .should('include', '/secure')

  })

})
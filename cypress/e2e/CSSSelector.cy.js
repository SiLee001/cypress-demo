describe('CSS Selectors Demo', () => {

  it('Uses different CSS selectors in Cypress', () => {

    // Open the login page
    cy.visit('https://the-internet.herokuapp.com/login')

    cy.wait(2000)

    // ==============================
    // 1. ID Selector (#id)
    // ==============================

    // Finds element using ID
    cy.get('#username')
      .type('tomsmith')

    cy.wait(1000)

    // ==============================
    // 2. Attribute Selector
    // ==============================

    // Finds password field using attribute
    cy.get('[name="password"]')
      .type('SuperSecretPassword!')

    cy.wait(1000)

    // ==============================
    // 3. Descendant Selector
    // ==============================

    // Finds button inside a form
    cy.get('form button')
      .click()

    cy.wait(2000)

    // ==============================
    // 4. Class Selector (.class)
    // ==============================

    // Success message has class "flash success"
    cy.get('.flash.success')
      .should('be.visible')
      .and('contain', 'You logged into a secure area!')

    cy.wait(2000)

    // ==============================
    // 5. URL Verification
    // ==============================

    cy.url()
      .should('include', '/secure')

  })

})
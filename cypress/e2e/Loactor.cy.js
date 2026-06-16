describe('Cypress Element Locators Demo', () => {

  it('Demonstrates different locator strategies', () => {

    // Open website
    cy.visit('https://the-internet.herokuapp.com/login')

    cy.wait(2000)

    // ====================================================
    // 1. Locate by ID
    // ====================================================

    cy.get('#username')
      .type('tomsmith')

    cy.wait(1000)

    // ====================================================
    // 2. Locate by Class
    // ====================================================

    cy.get('.radius')
      .click()

    cy.wait(2000)

    // Go back to login page
    cy.visit('https://the-internet.herokuapp.com/login')

    // ====================================================
    // 3. Locate by Tag Name
    // ====================================================

    cy.get('input')
      .should('have.length.at.least', 2)

    cy.wait(1000)

    // ====================================================
    // 4. Locate by Attribute
    // ====================================================

    cy.get('[name="password"]')
      .type('SuperSecretPassword!')

    cy.wait(1000)

    // ====================================================
    // 5. Locate by Text using contains()
    // ====================================================

    cy.contains('button', 'Login')
      .click()

    cy.wait(3000)

    // ====================================================
    // 6. Combination Selector
    // ====================================================

    cy.visit('https://the-internet.herokuapp.com/login')

    cy.get('form#login input[type="text"]')
      .type('Combination Selector')

    cy.wait(2000)

  })

})
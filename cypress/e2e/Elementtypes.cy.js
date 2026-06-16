describe('Using Element Types in Cypress', () => {

  it('Finds elements using HTML tags', () => {

    // Open website
    cy.visit('https://example.cypress.io/commands/actions')

    // Wait to observe execution
    cy.wait(3000)

    // Locate all input elements
    cy.get('input')
      .should('exist')

    // Locate all button elements
    cy.get('button')
      .should('have.length.at.least', 1)

    // Locate all div elements
    cy.get('div')
      .should('exist')

    // Type inside input field
    cy.get('.action-email')
      .type('test@gmail.com')

    cy.wait(2000)

    // Click button using element type
    cy.get('button')
      .contains('Submit')
      .click()

  })

})
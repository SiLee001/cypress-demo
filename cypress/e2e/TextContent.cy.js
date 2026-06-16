describe('Locate Elements Using Text Content', () => {

  it('Uses cy.contains() for links and buttons', () => {

    // Open website
    cy.visit('https://example.cypress.io')

    cy.wait(2000)

    // =========================================
    // Click link using visible text
    // =========================================

    cy.contains('type')
      .click()

    cy.wait(2000)

    // Verify URL
    cy.url()
      .should('include', '/commands/actions')

    cy.wait(2000)

    // =========================================
    // Verify button using text
    // =========================================

    cy.contains('button', 'Submit')
      .should('be.visible')

    cy.wait(2000)

    // =========================================
    // Using Regular Expression
    // =========================================

    cy.contains('button', /submit/i)
      .should('exist')

    cy.wait(2000)

  })

})
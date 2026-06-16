describe('My First Cypress Test', () => {

  it('Visits Wikipedia and verifies text', () => {
    cy.visit('https://www.wikipedia.org')

    cy.get('strong')
      .should('contain', 'Wikipedia')
  })

})
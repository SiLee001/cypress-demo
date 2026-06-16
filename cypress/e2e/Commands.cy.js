describe('Real-Time User Flow Test Suite', () => {
  const url = 'https://www.google.com'
  beforeEach(() => {
    cy.clearCookies()
    cy.clearLocalStorage()
    cy.visit(url)
  })
  it('Test 1: Search functionality with typing and assertions', () => {
    cy.url().should('include', 'google')
    // Type in search box
    cy.get('textarea[name="q"]').type('Cypress Testing')

    // Wait for suggestions
    cy.wait(2000)
    // Click Google Search button
    cy.contains('Google Search').click()
    // Validate results page
    cy.url().should('include', 'search')
    // Check if results contain expected text
    cy.contains('Cypress').should('be.visible')
  })
  it('Test 2: Reload and verify page behavior', () => {
    cy.get('textarea[name="q"]').type('Automation Testing')
    cy.reload()
    // After reload, input should be empty again
    cy.get('textarea[name="q"]').should('have.value', '')
  })
  it('Test 3: Pause execution for debugging', () => {
    cy.get('textarea[name="q"]').type('Debug Mode')
    // Pause test execution (manual debugging)
    cy.pause()

    cy.contains('Google Search').click()
  })
  it('Test 4: Execute system command', () => {
    // Runs command in system terminal
    cy.exec('echo Cypress Test Running')
  })
})


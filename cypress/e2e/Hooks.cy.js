describe('Hooks Example in Cypress', () => {
  before(() => {
    cy.log('Before all tests')
  })
  beforeEach(() => {
    cy.log('Visiting login page')
    cy.visit('https://the-internet.herokuapp.com/login')
  })
  it('Test 1 - should show login form', () => {
    cy.get('button[type="submit"]')
      .should('be.visible')
  })
  it('Test 2 - should have username and password inputs', () => {
    cy.get('#username').should('exist')

    cy.get('#password').should('exist')
  })
  afterEach(() => {
    cy.log('After each test')
  })
  after(() => {
    cy.log('After all tests')
  })
})

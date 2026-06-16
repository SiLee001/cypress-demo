describe('E-Commerce Hooks Real-Time Example', () => {

  // Runs once before all tests

  // Runs before every test
  beforeEach(() => {

     // Open login page
    cy.visit('https://www.saucedemo.com/')

    // Login before every test
    cy.get('#user-name')
      .type('standard_user')

    cy.get('#password')
      .type('secret_sauce')

    cy.get('#login-button')
      .click()

    // Verify login success
    cy.url().should('include', 'inventory')
  })

  // Test Case 1
  it('Add product to cart', () => {

    cy.get('#add-to-cart-sauce-labs-backpack')
      .click()

    cy.get('.shopping_cart_badge')
      .should('contain', '1')
  })

  // Test Case 2
  it('Open cart page', () => {

    cy.get('.shopping_cart_link')
      .click()

    cy.url().should('include', 'cart')
  })

  // Runs after every test
  afterEach(() => {

    // Take screenshot after every test
    cy.screenshot()

    // Clear cart after every test
    cy.get('body').then(($body) => {

      if ($body.find('.shopping_cart_link').length > 0) {

        cy.get('.shopping_cart_link').click()

        cy.get('button').then(($btn) => {

          if ($btn.text().includes('Remove')) {

            cy.contains('Remove').click()
          }
        })
      }
    })
  })

  // Runs once after all tests
  after(() => {

    // Logout
    cy.get('#react-burger-menu-btn').click()

    cy.get('#logout_sidebar_link').click()

    // Clear cookies
    cy.clearCookies()

    // Clear local storage
    cy.clearLocalStorage()
  })

})
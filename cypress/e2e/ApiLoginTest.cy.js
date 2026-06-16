describe('Real API Request', () => {

  it('gets comments from API', () => {

    cy.request(
      'https://jsonplaceholder.typicode.com/comments/1'
    )

    .then((response) => {

      // Validate status
      expect(response.status).to.equal(200)

      // Validate response data
      expect(response.body)
        .to.have.property('email')

      cy.log(response.body.email)

    })

  })

})
describe('Real API Request', () => {

  it('gets comments from API', () => {

    cy.request(
      'https://jsonplaceholder.typicode.com/comments/1'
    )

    .then((response) => {

      expect(response.status)
        .to.equal(200)

      expect(response.body)
        .to.have.property('email')

      cy.log(response.body.email)

    })

  })

})

describe('Stub API Response', () => {

  it('mocks users API', () => {

    // Intercept request
    cy.intercept(
      'GET',
      'https://jsonplaceholder.typicode.com/users',
      {

        statusCode: 200,

        body: [

          {
            id: 1,
            name: 'Alice'
          }

        ]

      }

    ).as('mockUsers')
    // Visit any page first
    cy.visit('https://example.cypress.io')

    // Trigger request from browser window
    cy.window().then((win) => {

      win.fetch(
        'https://jsonplaceholder.typicode.com/users'
      )

    })

    // Wait for intercept
    cy.wait('@mockUsers')
    // Validate intercepted response
    cy.get('@mockUsers')
      .its('response.statusCode')
      .should('eq', 200)

  })

})
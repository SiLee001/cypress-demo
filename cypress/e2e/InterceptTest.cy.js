describe('cy.intercept() Examples', () => {

  // 1. Spy on Request
  it('Spy on API Request', () => {

    cy.intercept('GET', '/api/users')
      .as('getUsers');

    cy.visit('http://127.0.0.1:5500/cypress/e2e/index.html');

    cy.wait('@getUsers')
      .then(({ request, response }) => {

        expect(request.method)
          .to.eq('GET');

        expect(response.statusCode)
          .to.eq(200);

      });

  });



  // 2. Stub Response
  it('Stub API Response', () => {

    cy.intercept('GET', '/api/users', {

      statusCode: 200,

      body: [
        {
          id: 101,
          name: 'Charlie'
        },
        {
          id: 102,
          name: 'Dana'
        }
      ]

    }).as('getUsers');



    cy.visit('http://127.0.0.1:5500/cypress/e2e/index.html');

    cy.wait('@getUsers');



    cy.contains('Charlie')
      .should('be.visible');

    cy.contains('Dana')
      .should('be.visible');

  });



  // 3. Simulate Error
  it('Simulate API Failure', () => {

    cy.intercept('GET', '/api/users', {

      statusCode: 500,

      body: {
        error: 'Server error'
      }

    }).as('getUsers');



    cy.visit('http://127.0.0.1:5500/cypress/e2e/index.html');

    cy.wait('@getUsers');



    cy.get('@getUsers')
      .its('response.statusCode')
      .should('eq', 500);

  });



  // 4. Use Fixture
  it('Load Data From Fixture', () => {

    cy.intercept('GET', '/api/users', {

      fixture: 'users.json'

    }).as('getUsers');



    cy.visit('http://127.0.0.1:5500/cypress/e2e/index.html');

    cy.wait('@getUsers');



    cy.contains('Eva')
      .should('be.visible');

    cy.contains('Frank')
      .should('be.visible');

  });

});
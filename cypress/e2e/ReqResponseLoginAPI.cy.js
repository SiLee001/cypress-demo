describe('Login API Test', () => {

  it('should login successfully', () => {

    cy.request({
      method: 'POST',
      url: 'https://dummyjson.com/auth/login',
      body: {
        username: 'emilys',
        password: 'emilyspass'
      }
    }).then((response) => {

      expect(response.status).to.eq(200);

      expect(response.body).to.have.property('accessToken');

      cy.log(response.body.accessToken);

    });

  });

});
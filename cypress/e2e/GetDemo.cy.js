describe('API Testing', () => {
  it('GET Users API', () => {
   cy.request('GET', 'https://jsonplaceholder.typicode.com/posts')
  .then((response) => {

    expect(response.status).to.eq(200)


      })
  })
})

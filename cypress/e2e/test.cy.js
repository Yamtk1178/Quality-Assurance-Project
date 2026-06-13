describe('My First Test', () => {

  it('Visit website and check title', () => {
    cy.visit('https://example.com');
    cy.title().should('include', 'Example');
  });

});
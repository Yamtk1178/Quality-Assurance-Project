describe('Dynamic Web Table Test', () => {

  it('Search for Rice and validate row data', () => {

    cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/offers');

    // 🔹 Search for "Rice"
    cy.get('#search-field').type('Rice');

    // 🔹 Wait for table update
    cy.wait(1000);

    // 🔹 Verify only one row is displayed
    cy.get('tbody tr').should('have.length', 1);

    // 🔹 Validate the row content
    cy.get('tbody tr').within(() => {

      // Product Name
      cy.get('td').eq(0).should('contain', 'Rice');

      // Price column
      cy.get('td').eq(1).invoke('text').then((price) => {
        expect(price).to.not.be.empty;
      });

      // Discount column
      cy.get('td').eq(2).invoke('text').then((discount) => {
        expect(discount).to.not.be.empty;
      });

    });

  });

});
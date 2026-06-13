describe('Verify Link href Attribute', () => {

  it('Check that Shop link points to /shop', () => {

    cy.visit('https://rahulshettyacademy.com/angularpractice/');

    // Wait until navigation bar is visible
    cy.get('a.nav-link', { timeout: 10000 }).should('be.visible');

    // Locate "Shop" link and verify href
    cy.contains('a', 'Shop')
      .should('have.attr', 'href', '/angularpractice/shop');

  });

});
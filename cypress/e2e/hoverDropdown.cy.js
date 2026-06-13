describe('Hover Dropdown Test', () => {

  it('Handle hover menu and verify submenu', () => {

    cy.visit('https://rahulshettyacademy.com/AutomationPractice/');

    // 🔹 Hover over main menu (mouse hover)
    cy.get('div.mouse-hover-content').invoke('show');

    // 🔹 Verify submenu is visible
    cy.get('div.mouse-hover-content').should('be.visible');

    // 🔹 Validate submenu items
    cy.contains('Top').should('be.visible');
    cy.contains('Reload').should('be.visible');

  });

});
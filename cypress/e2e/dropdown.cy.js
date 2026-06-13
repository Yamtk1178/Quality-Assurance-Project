describe('Dropdown Test', () => {

  it('Select option from dropdown and verify', () => {

    cy.visit('https://rahulshettyacademy.com/AutomationPractice/');

    // 🔹 Locate dropdown and select by value
    cy.get('#dropdown-class-example')
      .select('option2');

    // ✅ Verify selected value
    cy.get('#dropdown-class-example')
      .should('have.value', 'option2');

  });

});
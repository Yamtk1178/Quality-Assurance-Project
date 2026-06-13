describe('Multiple Checkbox Test', () => {

  it('Select multiple checkboxes and verify', () => {

    cy.visit('https://rahulshettyacademy.com/AutomationPractice/');

    // 🔹 Select checkbox with value option1
    cy.get('input[type="checkbox"][value="option1"]')
      .check()
      .should('be.checked');

    // 🔹 Select checkbox with value option2
    cy.get('input[type="checkbox"][value="option2"]')
      .check()
      .should('be.checked');

  });

});
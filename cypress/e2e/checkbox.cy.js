describe('Checkbox Test', () => {

  it('Select and Unselect checkbox', () => {

    cy.visit('https://rahulshettyacademy.com/AutomationPractice/');

    // 🔹 Locate checkbox (first checkbox)
    cy.get('input[type="checkbox"]').first().as('checkbox');

    // ✅ Check the checkbox
    cy.get('@checkbox').check();

    // ✅ Verify it is checked
    cy.get('@checkbox').should('be.checked');

    // ✅ Uncheck the checkbox
    cy.get('@checkbox').uncheck();

    // ✅ Verify it is NOT checked
    cy.get('@checkbox').should('not.be.checked');

  });

});
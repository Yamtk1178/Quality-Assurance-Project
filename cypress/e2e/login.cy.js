describe('Login Test - Invalid and Valid Credentials', () => {

  it('Verify error message and successful login', () => {

    cy.visit('https://practicetestautomation.com/practice-test-login/');

    // --- INVALID LOGIN ---
    cy.get('#username').should('be.visible').clear().type('wrongUser');
    cy.get('#password').clear().type('wrongPass');
    cy.get('#submit').click();

    // Verify error message
    cy.get('#error')
      .should('be.visible')
      .and('have.text', 'Your username is invalid!');

    // --- VALID LOGIN ---
    cy.visit('https://practicetestautomation.com/practice-test-login/');

    cy.get('#username').type('student');
    cy.get('#password').type('Password123');
    cy.get('#submit').click();

    // Verify successful login (redirect to dashboard)
    cy.url().should('include', '/logged-in-successfully/');

    cy.contains('Logged In Successfully').should('be.visible');

  });

});
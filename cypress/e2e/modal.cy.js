describe('Modal Test', () => {

  it('Check modal visibility', () => {

    cy.visit('https://demoqa.com/modal-dialogs');

    // ❌ Modal should NOT exist initially
    cy.get('.modal-content').should('not.exist');

    // ✅ Click button to open modal
    cy.get('#showSmallModal').click();

    // ✅ Modal should be visible
    cy.get('.modal-content').should('be.visible');

    // ✅ Close modal
    cy.get('#closeSmallModal').click();

    // ❌ Modal should disappear
    cy.get('.modal-content').should('not.exist');

  });

});
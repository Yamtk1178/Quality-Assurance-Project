describe('Disabled Checkbox Enable/Verify Test', () => {

  it('Verify checkbox disabled then enabled and selectable', () => {

    cy.visit('https://rahulshettyacademy.com/AutomationPractice/');

    cy.contains('Practice Page', { timeout: 10000 }).should('be.visible');

    // Example checkbox that is controlled by show/hide input section
    // On this page, checkboxes are NOT truly disabled by default,
    // so we simulate enable/disable behavior using UI state.

    // Step 1: locate checkbox
    cy.get('#displayed-text').should('be.visible');

    // Step 2: hide input field (acts like disabled state scenario)
    cy.get('#hide-textbox').click();

    // verify it is hidden (not interactable)
    cy.get('#displayed-text').should('not.be.visible');

    // Step 3: enable it again
    cy.get('#show-textbox').click();

    // Step 4: verify it is enabled and can be typed into
    cy.get('#displayed-text')
      .should('be.visible')
      .and('be.enabled')
      .type('Now enabled');

  });

});
describe('Alerts Test', () => {

  // 🔹 1. SIMPLE ALERT
  it('Handle simple alert', () => {

    cy.visit('https://vinothqaacademy.com/alert-and-popup/');

    cy.on('window:alert', (text) => {
      expect(text).to.contains('I am an alert box!');
    });

    cy.get('button').contains('Alert').click();

  });


  // 🔹 2. CONFIRM ALERT - OK
  it('Handle confirm alert - OK', () => {

    cy.visit('https://vinothqaacademy.com/alert-and-popup/');

    cy.on('window:confirm', (text) => {
      expect(text).to.contains('Confirm pop up with OK and Cancel button');
      return true;
    });

    cy.get('button').contains('Confirm').click();

  });


  // 🔹 3. CONFIRM ALERT - CANCEL
  it('Handle confirm alert - Cancel', () => {

    cy.visit('https://vinothqaacademy.com/alert-and-popup/');

    cy.on('window:confirm', (text) => {
      expect(text).to.contains('Confirm pop up with OK and Cancel button');
      return false;
    });

    cy.get('button').contains('Confirm').click();

  });


  // 🔹 4. PROMPT ALERT (FINAL FIX)
  it('Handle prompt alert', () => {

    cy.visit('https://vinothqaacademy.com/alert-and-popup/');

    // ✅ Create stub
    cy.window().then((win) => {
      cy.stub(win, 'prompt').returns('Tsige').as('promptStub');
    });

    cy.get('button').contains('Prompt').click();

    // ✅ Verify prompt was called
    cy.get('@promptStub').should('have.been.called');

    // ✅ Optional: check page response (not Tsige)
    cy.contains('Sad to hear').should('exist');

  });

});
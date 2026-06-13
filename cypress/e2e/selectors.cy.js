describe('Debug test', () => {
  it('Check page elements', () => {
    cy.visit('https://rahulshettyacademy.com/angularpractice/');
    cy.wait(3000);
    cy.get('body').debug(); 
    

    cy.get('input').should('have.length.greaterThan', 0);
  });
});
describe('Fixture with beforeEach', () => {

  beforeEach(function () {
    cy.fixture('user').then((data) => {
      this.user = data;
    });
  });

  it('Login Test', function () {

    cy.visit('https://practicetestautomation.com/practice-test-login/');

    cy.get('#username').type(this.user.username);
    cy.get('#password').type(this.user.password);

  });

});
Cypress.Commands.add('login', (email, password) => {
  // entrar al login
  cy.visit('/');

  // completar el form de login
  cy.get('input[type="email"]').type(email);
  cy.get('input[type="password"]').type(password);

  // enviar el form
  cy.get('form').submit();
  
  // verificar si el login fue exitoso
  cy.url().should('include', '/dashboard');
});

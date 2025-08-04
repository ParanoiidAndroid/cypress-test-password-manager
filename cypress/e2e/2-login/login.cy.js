describe('Página de Login', () => {
  
  it('Logeo de usuario existente y redirección al dashboard', () => {
    // comando pers. 
    cy.login('epistolares@test.com', 'password123');
    cy.contains('Panel de Contraseñas').should('be.visible'); 
  });
});

describe('Página de Login', () => {

  beforeEach(() => {
    cy.visit('/'); 
  });
  
  it('debería mostrar un error con credenciales inválidas', () => {
    // Login incorrecto
    cy.get('input[type="email"]').type('pruebaa@test.com');
    cy.get('input[type="password"]').type('noexiste');

    // Enviar el formulario
    cy.get('form').submit();

    // Verificación
    cy.contains('Credenciales inválidas').should('be.visible');
    // La URL no debería cambiar
    cy.url().should('eq', 'http://localhost:5173/'); 
  });
});

describe('Página de Login', () => {

  beforeEach(() => {
    cy.visit('/');
  });

  it('Manda a /register"', () => {
    cy.contains('Registrate').click();
    cy.url().should('include', '/register');
  });
});
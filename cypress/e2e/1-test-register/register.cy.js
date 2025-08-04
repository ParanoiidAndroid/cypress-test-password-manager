describe("Página de Registro", () => {

  // Antes de cada test va a la ruta raiz
  beforeEach(() => {
    cy.visit("/register");
  });

  // Primer caso: Registro exitoso y redirección
  it("Registra un nuevo usuario y redirige a la página de inicio", () => {
    const userEmail = `testuser${Date.now()}@test.com`;
    const userPassword = "password123";

    // Completar el formulario
    cy.get('input[type="email"]').type(userEmail);
    cy.get('input[placeholder="********"]').eq(0).type(userPassword);
    cy.get('input[placeholder="********"]').eq(1).type(userPassword);

    // Envío del formulario
    cy.get("form").submit();

    // Verificación: Espera del mensaje exitoso
    cy.contains("Cuenta creada correctamente").should("be.visible"); 
    
    // Verificación de redirección a la ruta raíz
    cy.url().should("eq", "http://localhost:5173/"); 
  });


  // Segundo caso de prueba: Interceptar la petición de registro para simular un error
  it('Muestra un error si el email ya está en uso (simulando un error del backend)', () => {
    cy.intercept('POST', 'http://localhost:5000/api/auth/register', { 
      statusCode: 409,
      body: { error: 'El email ya está registrado' }
    }).as('registerRequest');

    const userPassword = 'password123';

    // Llenar formulario
    cy.get('input[type="email"]').type('existing_user@test.com');
    cy.get('input[placeholder="********"]').eq(0).type(userPassword);
    cy.get('input[placeholder="********"]').eq(1).type(userPassword);

    // Enviar formulario
    cy.get('form').submit();

    // Esperar la respuesta simulada y verificar el mensaje de error
    cy.wait('@registerRequest');
    cy.contains('Hubo un problema al registrarse').should('be.visible');
    
    // Verificar que NO hubo redirección
    cy.url().should('eq', 'http://localhost:5173/register');
  });


  // Tercer caso de prueba: Verificación de error si las contraseñas no coinciden
  it('Muestra un error si las contraseñas no coinciden', () => {
    const userEmail = `testuser${Date.now()}@test.com`;

    // Llenar formulario con contraseñas diferentes
    cy.get('input[type="email"]').type(userEmail);
    cy.get('input[placeholder="********"]').eq(0).type('password123');
    cy.get('input[placeholder="********"]').eq(1).type('password456');

    // Enviar formulario
    cy.get('form').submit();

    // Verificaciones de error visual
    cy.contains('Las contraseñas no coinciden').should('be.visible');
    cy.url().should('eq', 'http://localhost:5173/register');
  });

});
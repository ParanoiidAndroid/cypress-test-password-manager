// cypress/e2e/logout.cy.js

describe("Flujo de Cerrar Sesión", () => {
  beforeEach(() => {
    cy.login("epistolares@test.com", "password123");

    cy.url().should("include", "/dashboard");
    cy.get("button").contains("Cerrar sesión").should("be.visible");
  });

  it("debería permitir a un usuario cerrar sesión y redirigir al login", () => {
    // Encuentra el botón de logout
    cy.get("button").contains("Cerrar sesión").click();

    // Verificación que cambió la URL
    cy.url().should("include", "/login");

    // Logout exitoso
    cy.contains("Mis Contraseñas").should("not.exist");
    cy.contains("Cerrar sesión").should("not.exist");
  });
});

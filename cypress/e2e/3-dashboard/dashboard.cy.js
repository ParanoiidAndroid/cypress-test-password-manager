describe("Dashboard - Panel de Contraseñas", () => {
  beforeEach(() => {
    cy.login("epistolares@test.com", "password123");
  });

  it("Crea una contraseña correctamente", () => {
    const serviceName = `Cypress Test ${Date.now()}`;
    const username = "testuser";
    const password = "passwordSegura123";
    const notes = "Creada con Cypress";

    cy.get("form").as("vaultForm");

    cy.get("@vaultForm").should("be.visible");

    cy.get("@vaultForm")
      .find('input[name="service"]')
      .should("be.visible")
      .type(serviceName);
    cy.get("@vaultForm")
      .find('input[name="username"]')
      .should("be.visible")
      .type(username);
    cy.get("@vaultForm")
      .find('input[name="password"]')
      .should("be.visible")
      .type(password);

    cy.get("@vaultForm")
      .find('input[name="notes"]')
      .should("be.visible")
      .type(notes);

    cy.get("@vaultForm").contains("Guardar contraseña").click();

    cy.contains(serviceName).should("be.visible");
    cy.get("@vaultForm").find('input[name="service"]').should("have.value", "");
    cy.get("@vaultForm").find('input[name="notes"]').should("have.value", "");
  });
});

// Agregar mejoras visuales cuando faltan campos por completar en la creación de contraseña

// Falta solucionar error de las cards, modificación de contraseña, eliminar contraseña, usar el generador de contraseña.

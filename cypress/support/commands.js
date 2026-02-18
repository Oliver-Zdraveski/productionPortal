Cypress.Commands.add("login", () => {
  cy.visit("/");

  
  cy.get('input[name="username"]', { timeout: 20000 })
    .should("be.visible")
    .clear()
    .type(Cypress.env("username"));

  cy.contains("Proceed", { timeout: 20000 })
    .should("be.visible")
    .click();

  
  cy.get('input[name="password"]', { timeout: 20000 })
    .should("be.visible")
    .clear()
    .type(Cypress.env("password"), { log: false });

  cy.contains("Sign in", { timeout: 20000 })
    .should("be.visible")
    .click();
});

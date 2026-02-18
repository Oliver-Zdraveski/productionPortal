import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
const navigationPage = require("../../pages/NavigationPage");


Given("I am logged in", () => {
  cy.login();
});

When("I navigate to the Templates page", () => {
  navigationPage.goToTemplates();
});

When("I click the Create Template button", () => {
  cy.origin("https://productionportal.master.mediagenix.io", () => {
    cy.on('uncaught:exception', (err, runnable) => {
      return false;
    });
    cy.get('button[title="Create Template"]', { timeout: 20000 })
      .should("be.visible")
      .click();
    cy.wait(2000);
  });
});

When("I log in with valid credentials", () => {
  cy.login();
});

Then("I should be logged in successfully", () => {
  cy.get('[data-testing-name="dropdown-menu-trigger"]', { timeout: 20000 })
    .should("be.visible");
});

Then("I should see the Create Template form", () => {
  cy.origin("https://productionportal.master.mediagenix.io", () => {
    cy.on('uncaught:exception', (err, runnable) => {
      return false;
    });
    cy.url({ timeout: 20000 })
      .should("eq", "https://productionportal.master.mediagenix.io/configurations/templates/add");
  });
});

Then("I should see the Templates page", () => {
  cy.origin("https://productionportal.master.mediagenix.io", () => {
    cy.on('uncaught:exception', (err, runnable) => {
      return false;
    });
    cy.contains("Create Template", { timeout: 20000 })
      .should("be.visible");
  });
});


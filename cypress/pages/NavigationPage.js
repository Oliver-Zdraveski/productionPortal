class NavigationPage {
  openHamburger() {
    cy.get('[data-testing-name="dropdown-menu-trigger"]', { timeout: 20000 })
      .should("be.visible")
      .click();
  }

  clickProductionPortal() {
    cy.contains("Production Portal", { timeout: 20000 })
      .should("be.visible")
      .click();
  }

  goToTemplates() {
    this.openHamburger();
    this.clickProductionPortal();

   
  cy.origin("https://productionportal.master.mediagenix.io", () => {
      cy.on('uncaught:exception', (err, runnable) => {
        return false;
      });
      
    cy.get('a[title="Go to configurations page"]', { timeout: 20000 })
      .should("be.visible")
      .click();
    cy.url({ timeout: 20000 }).should('include', '/configurations');  
     
    
    cy.contains('a', 'Templates')
     .should('be.visible')
     .click();

     
    
    });
  }
}

module.exports = new NavigationPage();

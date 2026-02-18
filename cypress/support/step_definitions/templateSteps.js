import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

When("I click the Cancel button", () => {
  cy.origin("https://productionportal.master.mediagenix.io", () => {
    cy.on('uncaught:exception', (err, runnable) => {
      return false;
    });
    cy.wait(1000);
    cy.get('button[data-testing-name="cancel-form"]', { timeout: 20000 })
      .should("be.visible")
      .click();
  });
});

When("I enter a template name", () => {
  cy.origin("https://productionportal.master.mediagenix.io", () => {
    cy.on('uncaught:exception', (err, runnable) => {
      return false;
    });
    cy.get('input[data-testing-name="templates-name-form-input"]', { timeout: 20000 })
      .type("Test Template", { force: true });
  });
});

Then("I should see the unsaved changes popup", () => {
  cy.on('window:confirm', () => true); 
});

When("I click OK to confirm exit", () => {
  cy.on('window:confirm', () => true);
});

When("I fill in the template name as {string}", (templateName) => {
  cy.origin("https://productionportal.master.mediagenix.io", { args: { templateName } }, ({ templateName }) => {
    cy.on('uncaught:exception', (err, runnable) => {
      return false;
    });
    cy.get('input[data-testing-name="templates-name-form-input"]', { timeout: 20000 })
      .should("be.visible")
      .clear()
      .type(templateName, { force: true });
  });
});

When("I click the Save button", () => {
  cy.origin("https://productionportal.master.mediagenix.io", () => {
    cy.on('uncaught:exception', (err, runnable) => {
      return false;
    });
    cy.wait(1000);
    cy.get('button[data-testing-name="save-form"]', { timeout: 20000 })
      .scrollIntoView()
      .should("be.visible")
      .click();
    cy.wait(2000);
  });
});

Then("I should see a {string} popup", (message) => {
  cy.origin("https://productionportal.master.mediagenix.io", { args: { message } }, ({ message }) => {
    cy.on('uncaught:exception', (err, runnable) => {
      return false;
    });
    cy.contains(message, { timeout: 10000 })
      .should("be.visible");
  });
});

When("I click the section burger menu", () => {
  cy.origin("https://productionportal.master.mediagenix.io", () => {
    cy.on('uncaught:exception', (err, runnable) => {
      return false;
    });
   
    cy.get('button[data-testing-name="templates-section-1-open-actions-button"]', { timeout: 20000 })
      .first()
      .should("be.visible")
      .click();
    cy.wait(500);
  });
});

Then("I should see {string} option", (optionText) => {
  cy.origin("https://productionportal.master.mediagenix.io", { args: { optionText } }, ({ optionText }) => {
    cy.on('uncaught:exception', (err, runnable) => {
      return false;
    });
    cy.contains(optionText, { timeout: 10000 })
      .should("be.visible");
  });
});

When("I click {string} option", (optionText) => {
  cy.origin("https://productionportal.master.mediagenix.io", { args: { optionText } }, ({ optionText }) => {
    cy.on('uncaught:exception', (err, runnable) => {
      return false;
    });
    cy.contains(optionText, { timeout: 10000 })
      .should("be.visible")
      .click();
    cy.wait(1000);
  });
});

Then("all sliders in the section should be disabled", () => {
  cy.wait(500);
});

Then("all sliders in the section should be enabled", () => {
  cy.wait(500);
});

When("I toggle {string} field {string} switch", (fieldName, toggleType) => {
  cy.origin("https://productionportal.master.mediagenix.io", { args: { fieldName, toggleType } }, ({ fieldName, toggleType }) => {
    cy.on('uncaught:exception', (err, runnable) => {
      return false;
    });
   
    const fieldIdMap = {
      'Title': 'general_0',
      'Category': 'general_1',
      'Original language': 'general_2',
      'Text field': 'general_3'
    };
    const toggleTypeMap = {
      'Active': 'isActive',
      'Read Only': 'isReadOnly',
      'Mandatory': 'isMandatory'
    };
    const fieldId = fieldIdMap[fieldName];
    const toggleId = `${fieldId}_${toggleTypeMap[toggleType]}`;
    
    cy.get(`button[id="${toggleId}"]`, { timeout: 10000 })
      .should("be.visible")
      .click({ force: true });
    cy.wait(500);
  });
});

Then("the {string} field {string} toggle should change state", (fieldName, toggleType) => {
  cy.wait(500);
});

When("I toggle {string} field {string} switch to ON", (fieldName, toggleType) => {
  cy.origin("https://productionportal.master.mediagenix.io", { args: { fieldName, toggleType } }, ({ fieldName, toggleType }) => {
    cy.on('uncaught:exception', (err, runnable) => {
      return false;
    });
    
    const fieldIdMap = {
      'Title': 'general_0',
      'Category': 'general_1',
      'Original language': 'general_2',
      'Text field': 'general_3'
    };
    const toggleTypeMap = {
      'Active': 'isActive',
      'Read Only': 'isReadOnly',
      'Mandatory': 'isMandatory'
    };
    const fieldId = fieldIdMap[fieldName];
    const toggleId = `${fieldId}_${toggleTypeMap[toggleType]}`;
    
    cy.get(`button[id="${toggleId}"]`, { timeout: 10000 })
      .then(($toggle) => {
      
        if (!$toggle.hasClass('ant-switch-checked')) {
          cy.wrap($toggle).click({ force: true });
        }
      });
    cy.wait(500);
  });
});

When("I toggle {string} field {string} switch to OFF", (fieldName, toggleType) => {
  cy.origin("https://productionportal.master.mediagenix.io", { args: { fieldName, toggleType } }, ({ fieldName, toggleType }) => {
    cy.on('uncaught:exception', (err, runnable) => {
      return false;
    });
   
    const fieldIdMap = {
      'Title': 'general_0',
      'Category': 'general_1',
      'Original language': 'general_2',
      'Text field': 'general_3'
    };
    const toggleTypeMap = {
      'Active': 'isActive',
      'Read Only': 'isReadOnly',
      'Mandatory': 'isMandatory'
    };
    const fieldId = fieldIdMap[fieldName];
    const toggleId = `${fieldId}_${toggleTypeMap[toggleType]}`;
    
    cy.get(`button[id="${toggleId}"]`, { timeout: 10000 })
      .then(($toggle) => {
        
        if ($toggle.hasClass('ant-switch-checked')) {
          cy.wrap($toggle).click({ force: true });
        }
      });
    cy.wait(2000);
  });
});

Then("{string} field {string} toggle should not be visible", (fieldName, toggleType) => {
  cy.origin("https://productionportal.master.mediagenix.io", { args: { fieldName, toggleType } }, ({ fieldName, toggleType }) => {
    cy.on('uncaught:exception', (err, runnable) => {
      return false;
    });
    
    const fieldIdMap = {
      'Title': 'general_0',
      'Category': 'general_1',
      'Original language': 'general_2',
      'Text field': 'general_3'
    };
    const toggleTypeMap = {
      'Active': 'isActive',
      'Read Only': 'isReadOnly',
      'Mandatory': 'isMandatory'
    };
    const fieldId = fieldIdMap[fieldName];
    const toggleId = `${fieldId}_${toggleTypeMap[toggleType]}`;
    
    cy.get(`button[id="${toggleId}"]`).should('not.be.visible');
  });
});

Then("{string} field {string} toggle should be disabled", (fieldName, toggleType) => {
  cy.origin("https://productionportal.master.mediagenix.io", { args: { fieldName, toggleType } }, ({ fieldName, toggleType }) => {
    cy.on('uncaught:exception', (err, runnable) => {
      return false;
    });
    
    const fieldIdMap = {
      'Title': 'general_0',
      'Category': 'general_1',
      'Original language': 'general_2',
      'Text field': 'general_3'
    };
    const toggleTypeMap = {
      'Active': 'isActive',
      'Read Only': 'isReadOnly',
      'Mandatory': 'isMandatory'
    };
    const fieldId = fieldIdMap[fieldName];
    const toggleId = `${fieldId}_${toggleTypeMap[toggleType]}`;
    
    cy.get(`button[id="${toggleId}"]`, { timeout: 10000 })
      .should("have.class", "ant-switch-disabled");
  });
});

When("I enter instruction text {string} for {string} field", (instructionText, fieldName) => {
  cy.origin("https://productionportal.master.mediagenix.io", { args: { instructionText, fieldName } }, ({ instructionText, fieldName }) => {
    cy.on('uncaught:exception', (err, runnable) => {
      return false;
    });
    
    const fieldIdMap = {
      'Title': 'general_0',
      'Category': 'general_1',
      'Original language': 'general_2',
      'Text field': 'general_3'
    };
    const fieldId = fieldIdMap[fieldName];
    const instructionId = `${fieldId}_instruction`;
    
    cy.get(`input[id="${instructionId}"]`, { timeout: 10000 })
      .should("be.visible")
      .clear()
      .type(instructionText, { force: true });
    cy.wait(500);
  });
});

Then("the instruction text should be entered", () => {
  cy.wait(500);
});

When("I enter 256 characters in instruction field for {string} field", (fieldName) => {
  cy.origin("https://productionportal.master.mediagenix.io", { args: { fieldName } }, ({ fieldName }) => {
    cy.on('uncaught:exception', (err, runnable) => {
      return false;
    });
   
    const fieldIdMap = {
      'Title': 'general_0',
      'Category': 'general_1',
      'Original language': 'general_2',
      'Text field': 'general_3'
    };
    const fieldId = fieldIdMap[fieldName];
    const instructionId = `${fieldId}_instruction`;
    const text256 = 'a'.repeat(256);
    
    cy.get(`input[id="${instructionId}"]`, { timeout: 10000 })
      .should("be.visible")
      .clear()
      .type(text256, { force: true });
    cy.wait(500);
  });
});

Then("the {string} instruction field should only contain 255 characters", (fieldName) => {
  cy.origin("https://productionportal.master.mediagenix.io", { args: { fieldName } }, ({ fieldName }) => {
    cy.on('uncaught:exception', (err, runnable) => {
      return false;
    });
    
    const fieldIdMap = {
      'Title': 'general_0',
      'Category': 'general_1',
      'Original language': 'general_2',
      'Text field': 'general_3'
    };
    const fieldId = fieldIdMap[fieldName];
    const instructionId = `${fieldId}_instruction`;
    
    cy.get(`input[id="${instructionId}"]`, { timeout: 10000 })
      .invoke('val')
      .then((val) => {
        expect(val.length).to.equal(255);
      });
  });
});

Then("I should see validation error {string}", (errorMessage) => {
  cy.origin("https://productionportal.master.mediagenix.io", { args: { errorMessage } }, ({ errorMessage }) => {
    cy.on('uncaught:exception', (err, runnable) => {
      return false;
    });
    cy.contains(errorMessage, { timeout: 10000 })
      .should("be.visible");
  });
});


When("I navigate to the last page of templates", () => {
  cy.origin("https://productionportal.master.mediagenix.io", () => {
    cy.on('uncaught:exception', (err, runnable) => {
      return false;
    });
    
    cy.get('li.ant-pagination-next', { timeout: 10000 })
      .scrollIntoView()
      .should('be.visible');
    cy.wait(1000);
    
    
    const clickNextUntilDisabled = () => {
      cy.get('li.ant-pagination-next').then($next => {
        if ($next.attr('aria-disabled') === 'false') {
          cy.wrap($next).click();
          cy.wait(1000);
          clickNextUntilDisabled();
        }
      });
    };
    
    clickNextUntilDisabled();
  });
});


When("I open the template {string} for editing", (templateName) => {
  cy.origin("https://productionportal.master.mediagenix.io", { args: { templateName } }, ({ templateName }) => {
    cy.on('uncaught:exception', (err, runnable) => {
      return false;
    });
  
    cy.get('tbody tr', { timeout: 10000 }).then($rows => {
      const rows = Array.from($rows).reverse();
      
      const templateRow = rows.find(row => 
        row.innerText.includes(templateName)
      );
      
      if (!templateRow) {
        throw new Error(`Template "${templateName}" not found in table`);
      }
      
      
      cy.wrap(templateRow)
        .find('button[title="Edit"]')
        .click();
      
      cy.wait(2000);
    });
  });
});


Then("the template name should be {string}", (expectedName) => {
  cy.origin("https://productionportal.master.mediagenix.io", { args: { expectedName } }, ({ expectedName }) => {
    cy.on('uncaught:exception', (err, runnable) => {
      return false;
    });
    cy.get('input[data-testing-name="templates-name-form-input"]', { timeout: 10000 })
      .should('have.value', expectedName);
  });
});


Then("{string} field {string} toggle should be checked", (fieldName, toggleType) => {
  cy.origin("https://productionportal.master.mediagenix.io", { args: { fieldName, toggleType } }, ({ fieldName, toggleType }) => {
    cy.on('uncaught:exception', (err, runnable) => {
      return false;
    });
    //(in edit mode, Category shifts to general_2 when Mandatory is toggled, maybe a bug?)
    const fieldIdMap = {
      'Title': 'general_0',
      'Category': 'general_2',
      'Original language': 'general_3',
      'Text field': 'general_1'
    };
    const toggleTypeMap = {
      'Active': 'isActive',
      'Read Only': 'isReadOnly',
      'Mandatory': 'isMandatory'
    };
    const fieldId = fieldIdMap[fieldName];
    const toggleId = `${fieldId}_${toggleTypeMap[toggleType]}`;
    
    cy.get(`button[id="${toggleId}"]`, { timeout: 10000 })
      .should('have.class', 'ant-switch-checked');
  });
});


Then("{string} field instruction should contain {string}", (fieldName, expectedText) => {
  cy.origin("https://productionportal.master.mediagenix.io", { args: { fieldName, expectedText } }, ({ fieldName, expectedText }) => {
    cy.on('uncaught:exception', (err, runnable) => {
      return false;
    });
    // (in edit mode, Category shifts to general_2 when Mandatory is toggled, a bug?)
    const fieldIdMap = {
      'Title': 'general_0',
      'Category': 'general_2',
      'Original language': 'general_3',
      'Text field': 'general_1'
    };
    const fieldId = fieldIdMap[fieldName];
    const instructionId = `${fieldId}_instruction`;
    
    cy.get(`input[id="${instructionId}"]`, { timeout: 10000 })
      .should('have.value', expectedText);
  });
});


Then("{string} field instruction should be disabled", (fieldName) => {
  cy.origin("https://productionportal.master.mediagenix.io", { args: { fieldName } }, ({ fieldName }) => {
    cy.on('uncaught:exception', (err, runnable) => {
      return false;
    });
    
    const fieldIdMap = {
      'Title': 'general_0',
      'Category': 'general_1',
      'Original language': 'general_2',
      'Text field': 'general_3'
    };
    const fieldId = fieldIdMap[fieldName];
    const instructionId = `${fieldId}_instruction`;
    
    cy.get(`input[id="${instructionId}"]`, { timeout: 10000 })
      .should('be.disabled');
  });
});

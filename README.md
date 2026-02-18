<<<<<<< HEAD
# Template Management Test Suite

End-to-end automated testing for template management functionality using Cypress and Cucumber BDD.

## 🚀 Technologies

- **Cypress** 15.10.0 - E2E testing framework
- **Cucumber BDD** (@badeball/cypress-cucumber-preprocessor) - Behavior-driven development
- **JavaScript** - Test implementation
- **Ant Design** - UI component library
- **Esbuild** - Fast test compilation

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

## 🔧 Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd company-cypress
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure credentials**
   ```bash
   # Copy the example file (Mac/Linux)
   cp cypress.env.example.json cypress.env.json
   
   # Or on Windows
   copy cypress.env.example.json cypress.env.json
   
   # Edit cypress.env.json with your credentials
   # This file is gitignored and won't be committed
   ```

## ▶️ Running Tests

**Open Cypress Test Runner (Interactive)**
```bash
npx cypress open
```
- Select E2E Testing
- Choose a browser
- Click on any `.feature` file to run

**Run All Tests (Headless)**
```bash
npx cypress run
```

**Run Specific Feature**
```bash
npx cypress run --spec "cypress/e2e/templates/createTemplate.feature"
```

**Run Tests in Specific Browser**
```bash
npx cypress run --browser chrome
```

## 📁 Project Structure

```
company-cypress/
├── cypress/
│   ├── e2e/
│   │   ├── authentication/         # Authentication feature files
│   │   │   └── login.feature
│   │   └── templates/              # Template feature files (BDD scenarios)
│   │       ├── createTemplate.feature
│   │       ├── navigateToTemplates.feature
│   │       ├── templateCancel.feature
│   │       ├── templateFieldConfiguration.feature
│   │       ├── templateSectionMenu.feature
│   │       └── VerifyCreateTemplateButton.feature
│   ├── pages/                      # Page Object Model
│   │   └── NavigationPage.js
│   └── support/
│       ├── commands.js             # Custom Cypress commands
│       ├── e2e.js                  # Global configuration
│       └── step_definitions/       # Cucumber step implementations
│           ├── commonSteps.js
│           └── templateSteps.js
├── .gitignore                      # Git ignore rules
├── cypress.config.js               # Cypress configuration
├── cypress.env.json                # Credentials (gitignored)
├── cypress.env.example.json        # Credential template
└── package.json                    # Dependencies
```

## 🎯 Test Coverage

### Features Tested
- ✅ User authentication (login)
- ✅ Navigation to Templates page
- ✅ Template creation workflow
- ✅ Cancel functionality with unsaved changes warning
- ✅ Section menu operations (Enable/Disable all)
- ✅ Field toggle configuration (Active, Read Only, Mandatory)
- ✅ Field toggle mutual exclusivity
- ✅ Instruction field validation (255 char limit)
- ✅ Required field validation
- ✅ Verify saved template settings (edit mode verification)

### Test Scenarios: 17 scenarios across 7 feature files

## 🔑 Key Features

### BDD with Cucumber
Human-readable test scenarios in Gherkin syntax:
```gherkin
Scenario: Create a template with field configuration
  Given I am logged in
  When I navigate to the Templates page
  And I click the Create Template button
  And I fill in the template name as "TeenTitans"
  And I toggle "Category" field "Mandatory" switch to ON
  And I click the Save button
  Then I should see a "Template created" popup
```

### Page Object Model
Separation of test logic and page interactions:
- `NavigationPage.js` - Encapsulates navigation workflows
- Reusable across multiple test scenarios
- Easy maintenance when UI changes

### Cross-Origin Testing
Uses `cy.origin()` for testing across different domains:
- Login on accounts.master.mediagenix.io
- Templates on productionportal.master.mediagenix.io

### Custom Commands
Reusable login command in `commands.js`:
```javascript
cy.login() // Handles complete login flow
```

## 🏗️ Design Approach

### Test Organization
- **Feature files**: Business-readable scenarios grouped by functionality
- **Step definitions**: Implementation of Gherkin steps
- **Page objects**: Reusable page interaction methods
- **Commands**: Common workflows (login, etc.)

### Selector Strategy
1. **ID selectors** (preferred): `button[id="general_1_isMandatory"]`
2. **data-testing-name attributes**: `[data-testing-name="templates-name-form-input"]`
3. **Title attributes**: `button[title="Create Template"]`
4. **Text-based** (last resort): `cy.contains("Create Template")`

### Error Handling
- Global error handler in `e2e.js` for known application errors
- Origin-specific handlers in each `cy.origin()` block (required by Cypress)


## 🧪 Testing Patterns

### Dynamic Field Mapping
Field IDs change based on form state (create vs. edit mode):
```javascript
// Create Mode
'Category': 'general_1'

// Edit Mode (after Mandatory toggle)
'Category': 'general_2'  // Shifted due to added instruction field
```

### Pagination Navigation
Recursive function to reach last page (newest templates):
```javascript
clickNextUntilDisabled()  // Clicks Next until aria-disabled="true"
```

### Bottom-to-Top Search
Searches table from bottom up to find newest records first

## 🐛 Known Challenges & Solutions

| Challenge | Solution |
|-----------|----------|
| Text-based selectors unreliable | Switched to ID-based selectors |
| Field IDs shift dynamically | Separate mappings for create/edit modes |
| Global error handlers don't work in cy.origin() | Added per-block error handlers |
| Popup disappears before check | Reduced wait from 4s to 2s |
| Unknown pagination depth | Recursive clicking until disabled |

## 🔒 Security Notes

- ✅ Credentials stored in `cypress.env.json` (gitignored)
- ✅ Never committed to Git
- ✅ Password logging disabled: `{ log: false }`
- ⚠️ Test environment only - not production credentials

### Protected Files (.gitignore)
The following are automatically excluded from Git:
- `cypress.env.json` - Your credentials
- `node_modules/` - Dependencies
- `cypress/screenshots/` - Test artifacts
- `cypress/videos/` - Test recordings
- IDE and OS files

## 🤝 Contributing

### Running Tests Before Commit
```bash
npx cypress run
```

### Code Standards
- Use BDD Gherkin for feature files
- Add comments for complex selectors

## 📚 Resources

- [Cypress Documentation](https://docs.cypress.io/)
- [Cucumber Preprocessor](https://github.com/badeball/cypress-cucumber-preprocessor)
- [Cypress Best Practices](https://docs.cypress.io/guides/references/best-practices)
- [Ant Design Components](https://ant.design/)

## 📝 License

This is a test project for demonstration purposes.

---

**Status**: ✅ All tests passing | 🚀 Ready for demo
=======
# productionPortal
>>>>>>> b2752dd6cdc52ea17acf2df344f5c2f91fbb0e67

Feature: Create Template

  Scenario: Create a simple template with only mandatory field
    Given I am logged in
    When I navigate to the Templates page
    And I click the Create Template button
    And I fill in the template name as "TeenTitans"
    And I click the Save button
    Then I should see a "Template created" popup
    Then I should see the Templates page

  Scenario: Verify template name is required when saving
    Given I am logged in
    When I navigate to the Templates page
    And I click the Create Template button
    And I click the Save button
    Then I should see validation error "Template name is required"

  Scenario: Create template with field configurations and verify it was saved
    Given I am logged in
    When I navigate to the Templates page
    And I click the Create Template button
    And I fill in the template name as "TeenTitans"
    And I toggle "Category" field "Mandatory" switch to ON
    And I enter instruction text "This is a test instruction" for "Category" field
    And I click the Save button
    Then I should see a "Template created" popup
    When I navigate to the last page of templates
    And I open the template "TeenTitans" for editing
    Then the template name should be "TeenTitans"
    And "Category" field "Active" toggle should be checked
    And "Category" field "Mandatory" toggle should be checked
    And "Category" field instruction should contain "This is a test instruction"

 

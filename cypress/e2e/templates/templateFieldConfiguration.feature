Feature: Template Field Configuration

  Scenario: Toggle Category field Active switch off hides Read Only and Mandatory
    Given I am logged in
    When I navigate to the Templates page
    And I click the Create Template button
    And I toggle "Category" field "Active" switch to OFF
    Then "Category" field "Read Only" toggle should not be visible
    And "Category" field "Mandatory" toggle should not be visible

  Scenario: Read Only toggle disables Mandatory toggle
    Given I am logged in
    When I navigate to the Templates page
    And I click the Create Template button
    And I toggle "Category" field "Read Only" switch to ON
    Then "Category" field "Mandatory" toggle should be disabled

  Scenario: Mandatory toggle disables Read Only toggle
    Given I am logged in
    When I navigate to the Templates page
    And I click the Create Template button
    And I toggle "Category" field "Mandatory" switch to ON
    Then "Category" field "Read Only" toggle should be disabled

  Scenario: Verify instruction field is disabled when Read Only is selected
    Given I am logged in
    When I navigate to the Templates page
    And I click the Create Template button
    And I toggle "Category" field "Read Only" switch to ON
    Then "Category" field instruction should be disabled

  Scenario: Add instruction text for Category field
    Given I am logged in
    When I navigate to the Templates page
    And I click the Create Template button
    And I enter instruction text "This is a category tooltip" for "Category" field
    Then the instruction text should be entered

  Scenario: Verify instruction field character limit
    Given I am logged in
    When I navigate to the Templates page
    And I click the Create Template button
    And I enter 256 characters in instruction field for "Category" field
    Then the "Category" instruction field should only contain 255 characters

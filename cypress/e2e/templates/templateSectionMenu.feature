Feature: Template Section Menu

  Scenario: Verify section burger menu contains Enable all and Disable all options
    Given I am logged in
    When I navigate to the Templates page
    And I click the Create Template button
    And I click the section burger menu
    Then I should see "Enable all" option
    And I should see "Disable all" option

  Scenario: Enable all functionality activates all sliders in section
    Given I am logged in
    When I navigate to the Templates page
    And I click the Create Template button
    And I click the section burger menu
    And I click "Disable all" option
    Then all sliders in the section should be disabled
    When I click the section burger menu
    And I click "Enable all" option
    Then all sliders in the section should be enabled

  Scenario: Disable all functionality deactivates all sliders in section
    Given I am logged in
    When I navigate to the Templates page
    And I click the Create Template button
    And I click the section burger menu
    And I click "Enable all" option
    Then all sliders in the section should be enabled
    When I click the section burger menu
    And I click "Disable all" option
    Then all sliders in the section should be disabled

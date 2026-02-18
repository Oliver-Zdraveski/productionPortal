Feature: Template Cancel

  Scenario: Cancel without any modifications returns to Templates page
    Given I am logged in
    When I navigate to the Templates page
    And I click the Create Template button
    And I click the Cancel button
    Then I should see the Templates page

  Scenario: Cancel with modifications shows unsaved changes confirmation
    Given I am logged in
    When I navigate to the Templates page
    And I click the Create Template button
    And I enter a template name
    And I click the Cancel button
    Then I should see the unsaved changes popup
    And I click OK to confirm exit
    Then I should see the Templates page
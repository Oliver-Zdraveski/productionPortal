Feature: Create Template Button

  Scenario: Verify Create Templates Button opens new template creation window
    Given I am logged in
    When I navigate to the Templates page
    And I click the Create Template button
    Then I should see the Create Template form
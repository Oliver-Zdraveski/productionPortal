Feature: Navigation

  Scenario: Navigate to Templates page
    Given I am logged in
    When I navigate to the Templates page
    Then I should see the Templates page

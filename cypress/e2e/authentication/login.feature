Feature: Login

  Scenario: User can log in successfully
    When I log in with valid credentials
    Then I should be logged in successfully
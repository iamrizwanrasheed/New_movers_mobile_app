Feature: Company validation
  
  To enter the screen login
  I must enter a valid company

  Scenario: Invalid company
    Given an incorrect company
    When the company enters
    Then the application should display an error message

  Scenario Outline: Valid company name
    Given that entered company
    When the company enters
    Then the application must enter the following screen


    Examples:
      |       company     |           result            |
      | test              |    Invalid company          |
      | oomovers          |    go to login screen       |
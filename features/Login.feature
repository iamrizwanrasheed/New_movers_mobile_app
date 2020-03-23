Feature: Login credentials
  To enter the application
  I must enter the correct credentials

  Scenario: Bad credentials
    Given an incorrect password
    When you enter the credentials
    Then the application should display an error message

  Scenario Outline: Correct credentials
    Given that a correct credential was entered
    When you enter the credentials
    Then the application must enter the following screen

  Scenario Outline: Some empty badge field
    Given that the email field is empty
    When credentials are validated
    Then the application should display an error message

    Examples:
      |       email       |     password      |           result            |
      | test@gr.com       |         1245      |    Invalid credentials      |
      |  apptest@grr.la   |      password     |    go to new screen         |
      |  empty            |      test         |  Do not leave empty fields  |
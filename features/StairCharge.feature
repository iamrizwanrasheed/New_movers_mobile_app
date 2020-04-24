Feature: Stair charge calculation

  Scenario: If you add all the data
    Given complete params
    When I send amount 100, type Per Stair, stairs 5
    Then it should return the expected value

  Scenario Outline: I don't receive for metro type
    Given I get the null 
    When it happens to me type
    Then the return value is expected to be 0


    Examples:
    |       amount     |       type      |       stair     |           result            |
    |       100        |     Per Stair   |       5         |           500               |
    |       100        |     null        |       5         |           0                 |

Feature: Ticket booking

  Scenario: Successful booking of standard seat
    Given user is on the main page
    When user selects a day
    And user selects a movie session
    And user selects a standard seat
    And user confirms booking
    Then user should see booking confirmation

  Scenario: Successful booking of VIP seat
    Given user is on the main page
    When user selects a day
    And user selects VIP session for Ведьмак in Современный зал
    And user selects a VIP seat
    And user confirms booking
    Then user should see booking confirmation

  Scenario: Booking without selecting seat
    Given user is on the main page
    When user selects a day
    And user selects a movie session
    And user confirms booking
    Then booking should not be completed

Feature: Validate Formula 1 Results on BBC Sport
  The BBC Sport Formula 1 results page must correctly display the top three finishers
  of the 2023 Las Vegas Grand Prix.

  Scenario: Validate the top 3 finishers are displayed correctly
    Given I navigate to the BBC Sport Formula 1 results page
    When I check the race results for the 2023 Las Vegas Grand Prix
    Then the top three finishers should be:
      | Position | Driver           |
      | 1st      | Max Verstappen   |
      | 2nd      | Charles Leclerc  |
      | 3rd      | Sergio Perez     |
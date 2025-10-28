Feature: Retrieve search results from BBC Sport
  As an editor,
  I want to ensure that whenever someone searches for "Sport in 2023",
  at least 4 relevant results are returned,
  so that users can access diverse and informative content.

  Scenario: Validate that at least 4 relevant results appear when searching for "Sport in 2023"
    Given I navigate to the BBC Sport homepage
    When I search for "Sport in 2023"
    Then I should see at least 4 search results

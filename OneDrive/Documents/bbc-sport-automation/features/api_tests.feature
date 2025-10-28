Feature: REST Countries API Automation

  Scenario: Validate API Schema for Countries
    Given I send a GET request to "https://restcountries.com/v3.1/all?fields=name,flags"
    Then the response should conform to the expected schema

  Scenario: Confirm the number of countries in the world
    Given I send a GET request to "https://restcountries.com/v3.1/all?fields=name,flags"
    Then I should see at least 195 countries in the response

  Scenario: Validate South Africa’s official languages include SASL
    Given I send a GET request to "https://restcountries.com/v3.1/all?fields=name,flags"
    Then the response for South Africa should include "South African Sign Language" in its official languages

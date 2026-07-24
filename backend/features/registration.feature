Feature: User registration and login
  As a fitness enthusiast
  I want to create an account
  So that I can organise and join meetups

  Scenario: Successful registration
    Given I am a new user with email "amy@example.com"
    When I register with a valid name and password
    Then I should receive an authentication token
    And I should be able to log in with the same credentials

  Scenario: Duplicate email is rejected
    Given a user already exists with email "amy2@example.com"
    When I try to register again with email "amy2@example.com"
    Then the registration should be rejected

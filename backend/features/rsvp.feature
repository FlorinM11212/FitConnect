Feature: RSVP to a meetup
  As a registered user
  I want to RSVP to an event
  So that the organiser knows I am attending

  Scenario: Joining an event with available spots
    Given an organiser has created "Sunrise Yoga" with capacity 2
    When I RSVP as "going" to "Sunrise Yoga"
    Then the attendee count for "Sunrise Yoga" should be 1

  Scenario: Cancelling an RSVP
    Given I have RSVP'd "going" to "Sunrise Hike"
    When I cancel my RSVP for "Sunrise Hike"
    Then the attendee count for "Sunrise Hike" should be 0

  Scenario: Event at capacity rejects new RSVPs
    Given "Small Studio Class" has capacity 1 and is fully booked
    When another user tries to RSVP "going" to "Small Studio Class"
    Then the RSVP should be rejected as full

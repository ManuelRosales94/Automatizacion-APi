Feature: PetStore User CRUD Operations
    As a PetStore API user
    I want to perform CRUD operations on users
    So that I can manage user data through the API

    Background:
        Given I have access to the PetStore API

    Scenario: Complete User CRUD Operations
        When I create a new user with the following details
            | username | firstName | lastName | email         | password    | phone      | userStatus |
            | testuser | John      | Doe      | john@test.com | password123 | 1234567890 | 1          |
        Then the user should be created successfully
        And I should receive a status code of 200

        When I search for the user by username "testuser"
        Then the user should be found
        And I should receive a status code of 200
        And the user details should match the created user

        When I update the user "testuser" with new details
            | firstName | lastName | email            |
            | Jane      | Smith    | jane@updated.com |
        Then the user should be updated successfully
        And I should receive a status code of 200

        # When I search for the updated user by username "testuser"
        # Then the user should be found
        # And I should receive a status code of 200
        # And the updated user details should match the new values

        # When I delete the user by username "testuser"
        # Then the user should be deleted successfully
        # And I should receive a status code of 200

        # When I search for the deleted user by username "testuser"
        # Then the user should not be found
        # And I should receive a status code of 404

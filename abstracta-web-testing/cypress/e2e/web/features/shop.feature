Feature: Purchase flow in OpenCart
    As a guest user
    I want to complete a purchase
    So that I can verify the checkout process works correctly

    Background:
        Given I am on the OpenCart homepage

    Scenario Outline: [Test Case <#>] - Buy two products as a guest
        When I add the product "MacBook" to the cart
        And I add the product "iPhone" to the cart
        And I proceed to checkout as a guest
        And I fill in my billing details as a guest
            | firstName | lastName | email             | telephone | address     | city | postcode | country | region |
            | John      | Doe      | john@testmail.com | 999999999 | Fake Street | Lima | 15000    | Peru    | Lima   |
        And I confirm the delivery method
        And I select the payment method "Cash On Delivery"
        And I confirm the order
        Then I should see the message "Your order has been placed!"

        Examples:
            | # | environment | Header 3 |
            | 1 | qa          | Value 3  |
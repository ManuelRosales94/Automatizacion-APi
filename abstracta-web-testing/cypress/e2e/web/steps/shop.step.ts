import ShopPage from "../pages/shop.page";
import { DataTable } from "@badeball/cypress-cucumber-preprocessor";


const {
  Given,
  When,
  Then,
} = require("@badeball/cypress-cucumber-preprocessor");

Given(
  /^I am on the OpenCart homepage$/,
  () => {
    cy.visit(`${Cypress.env("BASE_URL")}`);
  }
);

When("I add the product {string} to the cart", (productName: string) => {
  ShopPage.addProductToCartByName(productName);
});


When("I proceed to checkout as a guest", () => {
  ShopPage.proceedToCheckout();
});

When("I fill in my billing details as a guest", (dataTable: DataTable) => {
  ShopPage.fillBillingDetails(dataTable);
});

When("I confirm the delivery method", () => {
  ShopPage.confirmDeliveryMethod();
});

When("I select the payment method {string}", (paymentMethod: string) => {
  ShopPage.selectPaymentMethod();
});

When("I confirm the order", () => {
  ShopPage.confirmOrder();
});

Then("I should see the message {string}", (expectedMessage: string) => {
  ShopPage.verifyOrderMessage(expectedMessage);
});
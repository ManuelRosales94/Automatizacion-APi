import { DataTable } from "@badeball/cypress-cucumber-preprocessor";


export default class ShopPage {
  static addProductToCartByName(productName: string) {
    cy.wait(1000);
    cy.fixture("shop").then((el) => {
      cy.get(el.PRODUCT_THUMB).each(($el) => {
        const name = $el.find(el.PRODUCT_NAME).text().trim();
    
        if (name.includes(productName)) {
          cy.wrap($el).find(el.ADD_TO_CART_BUTTON).click();
        }
      });
    });
  }

  static proceedToCheckout() {
    cy.wait(1000);
    cy.fixture("shop").then((el) => {
      cy.get(el.CHECKOUT_BUTTON).contains("Checkout").click();
      cy.get(el.GUEST_CHECKOUT).check();
      cy.clickAbstract(el.ACCOUNT_BUTTON);
    });
  }

  static fillBillingDetails(datatable: DataTable) {
    cy.wait(1000);
    cy.fixture("shop").then((el) => {
      datatable.hashes().forEach((row) => {
        cy.typeAbstract(el.INPUT_PAYMENT_FIRSTNAME, row.firstName);
        cy.typeAbstract(el.INPUT_PAYMENT_LASTNAME, row.lastName);
        cy.typeAbstract(el.INPUT_PAYMENT_EMAIL, row.email);
        cy.typeAbstract(el.INPUT_PAYMENT_TELEPHONE, row.telephone);
        cy.typeAbstract(el.INPUT_PAYMENT_ADDRESS_1, row.address);
        cy.typeAbstract(el.INPUT_PAYMENT_CITY, row.city);
        cy.typeAbstract(el.INPUT_PAYMENT_POSTCODE, row.postcode);
        cy.selectAbstract(el.INPUT_PAYMENT_COUNTRY, row.country);
        cy.selectAbstract(el.INPUT_PAYMENT_ZONE, row.region);
        cy.clickAbstract(el.INPUT_PAYMENT_BUTTON_GUEST);
      });
    });
  }

  static confirmDeliveryMethod() {
    cy.wait(1000);
    cy.fixture("shop").then((el) => {
      cy.clickAbstract(el.SHIPPING_METHOD_BUTTON);
    });
  }

  static selectPaymentMethod() {
    cy.wait(1000);
    cy.fixture("shop").then((el) => {
      cy.get(el.AGREE_CHECKBOX).check();
      cy.clickAbstract(el.PAYMENT_METHOD_BUTTON);
    });
  }

  static confirmOrder() {
    cy.wait(1000);
    cy.fixture("shop").then((el) => {
      cy.clickAbstract(el.CONFIRM_BUTTON);
    });
  }

  static verifyOrderMessage(expectedMessage: string) {
    cy.wait(1000);
    cy.fixture("shop").then((el) => {
      cy.expectOle(el.SUCCESS_MESSAGE, expectedMessage);
    });
  }
}
import { DataTable } from "@badeball/cypress-cucumber-preprocessor";
import PetStorePage from "../pages/petstore.page";

const {
  Given,
  When,
  Then,
} = require("@badeball/cypress-cucumber-preprocessor");

Given("I have access to the PetStore API", () => {
  // Verificar que la API esté disponible
  cy.request({
    method: 'GET',
    url: `${Cypress.env("PETSTORE_API_URL")}/swagger.json`,
    failOnStatusCode: false
  }).then((response) => {
    expect(response.status).to.be.oneOf([200, 404]); // 404 es aceptable para swagger.json
  });
});

When("I create a new user with the following details", (dataTable: DataTable) => {
  const userData = dataTable.hashes()[0];
  PetStorePage.createUser(userData);
});

Then("the user should be created successfully", () => {
  PetStorePage.verifyUserCreated();
});

Then("I should receive a status code of {int}", (expectedStatusCode: number) => {
  PetStorePage.verifyStatusCode(expectedStatusCode);
});

When("I search for the user by username {string}", (username: string) => {
  PetStorePage.getUserByUsername(username);
});

Then("the user should be found", () => {
  PetStorePage.verifyUserFound();
});

Then("the user details should match the created user", () => {
  PetStorePage.verifyUserDetailsMatch();
});

When("I update the user {string} with new details", (username: string, dataTable: DataTable) => {
  const updateData = dataTable.hashes()[0];
  PetStorePage.updateUser(username, updateData);
});

Then("the user should be updated successfully", () => {
  PetStorePage.verifyUserUpdated();
});

Then("the updated user details should match the new values", () => {
  PetStorePage.verifyUpdatedUserDetails();
});

When("I delete the user by username {string}", (username: string) => {
  PetStorePage.deleteUser(username);
});

Then("the user should be deleted successfully", () => {
  PetStorePage.verifyUserDeleted();
});

When("I search for the deleted user by username {string}", (username: string) => {
  PetStorePage.getUserByUsername(username);
});

Then("the user should not be found", () => {
  PetStorePage.verifyUserNotFound();
});

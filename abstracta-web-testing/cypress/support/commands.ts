/// <reference types="cypress" />
// ***********************************************

declare global {
    namespace Cypress {
      interface Chainable {
        selectAbstract(selector: string, option: string): Chainable<Element>;
        typeAbstract(selector: string, value: string): Chainable<Element>;
        clickAbstract(selector: string): Chainable<Element>;
        expectOle(selector: string, value: string): Chainable<Element>;
        
        // API Commands
        apiRequest(method: string, url: string, body?: any, headers?: any): Chainable<any>;
        verifyApiResponse(expectedStatus: number): Chainable<any>;
        verifyApiResponseBody(expectedBody: any): Chainable<any>;
        logApiResponse(): Chainable<any>;
      }
    }
  }
  
  Cypress.Commands.add("selectAbstract", (selector: string, option: string) => {
    cy.get(selector).should("exist").and("be.visible").select(option);
  });
  
  Cypress.Commands.add("typeAbstract", (selector: string, value: string) => {
    cy.get(selector).should("exist").and("be.visible").clear().type(value);
  });
  
  Cypress.Commands.add("clickAbstract", (selector: string) => {
    cy.get(selector).should("exist").and("be.visible").click();
  });
  
  Cypress.Commands.add("expectOle", (selector: string, value: string) => {
    cy.get(selector)
      .invoke("text")
      .then((text) => {
        const trimmedText = text.trim();
        expect(trimmedText).to.include(value, `Expected to be ${value}`);
      });
  });

  // API Commands
  Cypress.Commands.add("apiRequest", (method: string, url: string, body?: any, headers?: any) => {
    const defaultHeaders = {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    };
    
    const requestOptions = {
      method,
      url,
      headers: { ...defaultHeaders, ...headers },
      failOnStatusCode: false
    };
    if (body) {
      (requestOptions as any).body = body;
    }
    
    return cy.request(requestOptions);
  });

  Cypress.Commands.add("verifyApiResponse", (expectedStatus: number) => {
    cy.get('@apiResponse').then((response: any) => {
      expect(response.status).to.equal(expectedStatus);
    });
  });

  Cypress.Commands.add("verifyApiResponseBody", (expectedBody: any) => {
    cy.get('@apiResponse').then((response: any) => {
      expect(response.body).to.deep.include(expectedBody);
    });
  });

  Cypress.Commands.add("logApiResponse", () => {
    cy.get('@apiResponse').then((response: any) => {
      cy.log('API Response Status:', response.status);
      cy.log('API Response Body:', JSON.stringify(response.body, null, 2));
    });
  });
  
  export {};
  
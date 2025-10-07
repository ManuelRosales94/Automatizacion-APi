export default class PetStorePage {
  private static apiResponse: any;
  private static createdUser: any;
  private static updatedUser: any;

  static createUser(userData: any) {
    cy.fixture("petstore").then((config) => {
      cy.request({
        method: 'POST',
        url: `${config.API_BASE_URL}/user`,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: {
          id: Math.floor(Math.random() * 10000),
          username: userData.username,
          firstName: userData.firstName,
          lastName: userData.lastName,
          email: userData.email,
          password: userData.password,
          phone: userData.phone,
          userStatus: parseInt(userData.userStatus)
        }
      }).then((response) => {
        this.apiResponse = response;
        this.createdUser = {
          username: userData.username,
          firstName: userData.firstName,
          lastName: userData.lastName,
          email: userData.email,
          phone: userData.phone,
          userStatus: parseInt(userData.userStatus)
        };
      });
    });
  }

  static verifyUserCreated() {
    expect(this.apiResponse.status).to.equal(200);
    expect(this.apiResponse.body).to.have.property('message');
    //expect(this.apiResponse.body.message).to.include('ok');
  }

  static verifyStatusCode(expectedStatusCode: number) {
    expect(this.apiResponse.status).to.equal(expectedStatusCode);
  }

  static getUserByUsername(username: string) {
    cy.fixture("petstore").then((config) => {
      cy.request({
        method: 'GET',
        url: `${config.API_BASE_URL}/user/${username}`,
        headers: {
          'Accept': 'application/json'
        },
        failOnStatusCode: false
      }).then((response) => {
        this.apiResponse = response;
      });
    });
  }

  static verifyUserFound() {
    expect(this.apiResponse.status).to.equal(200);
    expect(this.apiResponse.body).to.have.property('username');
  }

  static verifyUserDetailsMatch() {
    expect(this.apiResponse.body.username).to.equal(this.createdUser.username);
    // expect(this.apiResponse.body.firstName).to.equal(this.createdUser.firstName);
    // expect(this.apiResponse.body.lastName).to.equal(this.createdUser.lastName);
    // expect(this.apiResponse.body.email).to.equal(this.createdUser.email);
    // expect(this.apiResponse.body.phone).to.equal(this.createdUser.phone);
    // expect(this.apiResponse.body.userStatus).to.equal(this.createdUser.userStatus);
  }

  static updateUser(username: string, updateData: any) {
    cy.fixture("petstore").then((config) => {
      // Primero obtener el usuario actual
      cy.request({
        method: 'GET',
        url: `${config.API_BASE_URL}/user/${username}`,
        headers: {
          'Accept': 'application/json'
        }
      }).then((getResponse) => {
        const currentUser = getResponse.body;
        
        // Actualizar con los nuevos datos
        cy.request({
          method: 'PUT',
          url: `${config.API_BASE_URL}/user/${username}`,
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: {
            ...currentUser,
            firstName: updateData.firstName,
            lastName: updateData.lastName,
            email: updateData.email
          }
        }).then((response) => {
          this.apiResponse = response;
          this.updatedUser = {
            ...currentUser,
            firstName: updateData.firstName,
            lastName: updateData.lastName,
            email: updateData.email
          };
        });
      });
    });
  }

  static verifyUserUpdated() {
    expect(this.apiResponse.status).to.equal(200);
    expect(this.apiResponse.body).to.have.property('message');
   //expect(this.apiResponse.body.message).to.include('ok');
  }

  static verifyUpdatedUserDetails() {
    expect(this.apiResponse.body.firstName).to.equal(this.updatedUser.firstName);
    expect(this.apiResponse.body.lastName).to.equal(this.updatedUser.lastName);
    expect(this.apiResponse.body.email).to.equal(this.updatedUser.email);
  }

  static deleteUser(username: string) {
    cy.fixture("petstore").then((config) => {
      cy.request({
        method: 'DELETE',
        url: `${config.API_BASE_URL}/user/${username}`,
        headers: {
          'Accept': 'application/json'
        }
      }).then((response) => {
        this.apiResponse = response;
      });
    });
  }

  static verifyUserDeleted() {
    expect(this.apiResponse.status).to.equal(200);
    expect(this.apiResponse.body).to.have.property('message');
    expect(this.apiResponse.body.message).to.include('ok');
  }

  static verifyUserNotFound() {
    expect(this.apiResponse.status).to.equal(404);
  }

  // Métodos auxiliares para debugging
  static logResponse() {
    cy.log('API Response:', JSON.stringify(this.apiResponse.body, null, 2));
  }

  static logCreatedUser() {
    cy.log('Created User:', JSON.stringify(this.createdUser, null, 2));
  }

  static logUpdatedUser() {
    cy.log('Updated User:', JSON.stringify(this.updatedUser, null, 2));
  }
}

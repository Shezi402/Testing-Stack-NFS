// cypress/e2e/fullFlow.cy.js
// Simulates a real user: register -> login -> add a job application -> see it appear -> logout.
// Requires both backend (port 5000) and frontend (port 5173) dev servers running.

describe("Full user flow: register -> login -> add application -> logout", () => {
  const user = {
    name: "Cypress Tester",
    email: `cypress${Date.now()}@example.com`,
    password: "Password123!",
  };

  it("completes the full flow end to end", () => {
    // 1. Register
    cy.visit("/register");
    cy.get('input[name="name"]').type(user.name);
    cy.get('input[name="email"]').type(user.email);
    cy.get('input[name="password"]').type(user.password);
    cy.contains("button", "Register").click();

    cy.url().should("include", "/login");

    // 2. Login
    cy.get("#email").type(user.email);
    cy.get("#password").type(user.password);
    cy.contains("button", "Log In").click();

    cy.url().should("include", "/dashboard");
    cy.contains(user.name).should("be.visible");

    // 3. Add a new job application
    cy.get("#company").type("Acme Corp");
    cy.get("#role").type("Frontend Developer");
    cy.get("#status").select("Applied");
    cy.contains("button", "Add Application").click();

    // 4. See it appear in the list
    cy.contains("Acme Corp").should("be.visible");
    cy.contains("Frontend Developer").should("be.visible");

    // 5. Logout
    cy.contains("button", "Log Out").click();
    cy.url().should("include", "/login");
  });
});

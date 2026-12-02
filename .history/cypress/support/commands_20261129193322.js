// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// LOGIN

Cypress.Commands.add('login', (email, senha) => {
    cy.visit('http://localhost:3000/login.html');
    cy.get('#email').should('be.visible').and('be.enabled').type(email);
    cy.get('#password').should('be.visible') .and('be.enabled').type(senha);
    cy.get('#login-btn').should('be.visible') .click();
    cy.url({ timeout: 10000 }).should('include', 'admin-dashboard.html');
});

//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
Cypress.Commands.add('adicionarLivro', (titulo, autor, categoria, copias) => {
    cy.get('.btn-success').should('be.visible').click();
    cy.get('#book-title').should('be.visible').clear().type(titulo);
    cy.get('#book-author').should('be.visible').clear().type(autor);
    cy.get('#book-category').should('be.visible').select(categoria);
    cy.get('#book-copies').should('be.visible').clear().type(String(copias));
    cy.get('#save-book-btn').should('be.visible').click();
    cy.get('#alert-container', { timeout: 10000 }).should('be.visible').and('contain.text', 'Livro adicionado com sucesso!');
});
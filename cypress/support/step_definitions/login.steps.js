import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

Given('que estou na página de login', () => {
    cy.visit('/login.html');
});

When('realizo login com o email {string} e a senha {string}', (email, senha) => {
    cy.intercept('POST', '**/api/login').as('autenticacao');
    cy.preencherLogin(email, senha);
});

Then('devo ser direcionado para o painel administrativo', () => {
    cy.wait('@autenticacao').its('response.statusCode').should('eq', 200);

    cy.url().should('include', 'admin-dashboard.html');
});

Then('o acesso deve ser negado', () => {
    cy.wait('@autenticacao')
        .its('response.statusCode')
        .should('be.oneOf', [400, 401, 403]);

    cy.url().should('include', 'login.html');

    cy.get('#login-btn').should('be.visible');

    cy.get('#alert-container')
        .should('be.visible')
        .and('have.class', 'alert-danger')
        .and('contain.text', 'Email ou senha incorretos.');
});
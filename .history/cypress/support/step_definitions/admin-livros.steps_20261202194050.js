import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

Given('que estou na página de administrador de livros', () => {
    cy.login('admin@biblioteca.com', 'admin123');

    cy.visit('/admin-books.html');
    cy.url({ timeout: 10000 }).should('include', 'admin-books.html');
    cy.get('#search-input', { timeout: 10000 }).should('be.visible');
    cy.get('h1').should('contain.text', 'Gerenciar Livros');
});

Given('que estou na página de administrador de livros', () => {
    cy.visit('http://localhost:3000/admin-books.html');
    cy.url({ timeout: 10000 }).should('include', 'admin-books.html');
    cy.get('#search-input', { timeout: 10000 }).should('be.visible');
    cy.get('h1').should('contain.text', 'Gerenciar Livros');
});

When('eu adiciono um novo livro com os dados obrigatórios', () => {
    cy.adicionarLivro('LivroTeste', 'AutorTeste', 'Fantasia', 5);
});

Given('existe o livro {string} no catálogo', (titulo) => {
    cy.intercept('GET', '**/api/books?*search=*').as('buscarLivro');
    cy.get('#search-input').should('be.visible').clear().type(titulo);
    cy.wait('@buscarLivro').its('response.statusCode').should('eq', 200);
    cy.contains('tr', titulo, { timeout: 10000 }).should('be.visible');
});

When('eu edito os detalhes do livro {string}', (titulo) => {
    cy.contains('tr', titulo).should('be.visible');
    cy.contains('tr', titulo).find('button.btn-outline-primary').should('be.visible').and('be.enabled');
    cy.contains('tr', titulo).find('button.btn-outline-primary').click();
    cy.get('#book-category').should('be.visible').select('Terror');
    cy.get('#save-book-btn').should('be.visible').click();
});

When('eu removo o livro {string}', (titulo) => {
    cy.contains('tr', titulo).find('button.btn-outline-danger').should('be.visible').click();
    cy.get('#confirm-delete-btn').should('be.visible').click();
});

Then('deve aparecer uma mensagem: {string}', (mensagem) => {
    cy.get('#alert-container').should('be.visible').and('contain.text', mensagem);
});


// Adicionar vários livros utilizando Data Table
When('eu adiciono novos livros com os seguintes dados:', (dataTable) => {
    dataTable.hashes().forEach((livro) => {
        cy.adicionarLivro(
            livro.título,
            livro.autor,
            livro.categoria,
            Number(livro.exemplares)
        );
    });
});

// Adicionar livros utilizando Esquema do Cenário
When('eu adiciono um livro com título {string}, {string}, {string} e {int}', (titulo, autor, categoria, exemplares) => {
    cy.adicionarLivro(titulo, autor, categoria, exemplares);
});

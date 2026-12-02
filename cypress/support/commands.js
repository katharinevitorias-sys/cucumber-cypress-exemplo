
// PREENCHER CREDENCIAIS DE LOGIN
Cypress.Commands.add('preencherLogin', (email, senha) => {
    cy.get('#email').should('be.visible').and('be.enabled').clear().type(email);
    cy.get('#password').should('be.visible').and('be.enabled').clear().type(senha, { log: false });
    cy.get('#login-btn').should('be.visible').and('be.enabled').click();
});

// LOGIN ADMINISTRATIVO
Cypress.Commands.add('login', (email, senha) => {
    cy.visit('http://localhost:3000/login.html');
    cy.preencherLogin(email, senha);
    cy.url({ timeout: 10000 }).should('include', 'admin-dashboard.html');
});

// ADICIONAR LIVRO
Cypress.Commands.add('adicionarLivro', (titulo, autor, categoria, copias) => {
    cy.get('.btn-success').should('be.visible').click();
    cy.get('#book-title').should('be.visible').clear().type(titulo);
    cy.get('#book-author').should('be.visible').clear().type(autor);
    cy.get('#book-category').should('be.visible').select(categoria);
    cy.get('#book-copies').should('be.visible').clear().type(String(copias));
    cy.get('#save-book-btn').should('be.visible').click();
    cy.get('#alert-container', { timeout: 10000 }).should('be.visible').and('contain.text', 'Livro adicionado com sucesso!');
});

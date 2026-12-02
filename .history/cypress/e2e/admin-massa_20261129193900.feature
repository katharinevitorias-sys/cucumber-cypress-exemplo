#language: pt

Funcionalidade: Administrar livros no hub de leitura
  Como um administrador do sistema hub de leitura
  Quero adicionar, editar e remover livros
  Para que eu possa manter o catálogo de livros atualizado

  Cenário: Adicionar novos livros             
    Dado que estou na página de administrador de livros
    Quando eu adiciono novos livros com os seguintes dados:
    | título | autor | categoria | exemplares |
    | Livro de Teste 1 | Autor de Teste 1 | Aventura | 2 |
    | Livro de Teste 2 | Autor de Teste 2 | Romance | 3 |
    | Livro de Teste 3 | Autor de Teste 3 | Aventura | 400 |
    | Livro de Teste 4 | Autor de Teste 4 | Terror | 1 |
    | Livro de Teste 5 | Autor de Teste 5 | Fantasia | 5 |
    | Livro de Teste 6 | Autor de Teste 6 | Infantil | 2 |
    Então deve aparecer uma mensagem: "Livro adicionado com sucesso!"

  Esquema do Cenário: Adicionar livros usando esquema do cenário
    Dado que estou na página de administrador de livros
    Quando eu adiciono um livro com título "<título>", "<autor>", "<categoria>" e "<exemplares>"
    Então deve aparecer uma mensagem: "Livro adicionado com sucesso!"

    Exemplos:
    | título | autor | categoria | exemplares |
    | Livro de Testes claros 1                 | Autor de Teste 1                 | Biografia  | 2147 |
    | Livro de Teste com nome enorme 3         | Autor de Teste 3                 | Aventura   | 400  |
    | Livro de Teste escuro 5                  | Au 5                             | Tecnologia | 548  |
    | Livro de Testes complexos 6              | Autor de Teste 6                 | Infantil   | 211  |
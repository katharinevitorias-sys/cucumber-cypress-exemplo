#language: pt

Funcionalidade: Administrar livros no hub de leitura
  Como um administrador do sistema hub de leitura
  Quero adicionar, editar e remover livros
  Para que eu possa manter o catálogo de livros atualizado

  Cenário: Adicionar novos livros             
    Dado que estou na página de administrador de livros
    Quando eu adiciono um novos livros com os seguinte dados;
    |título | autor | categoria | exemplares |
    |Livro de Teste 1 | Autor de Teste 1 | aventura | 2 |
    |Livro de Teste 2 | Autor de Teste 2 | romance | 3 |
    |Livro de Teste 3 | Autor de Teste 3 | ficção científica | 400 |
    Então deve aparecer uma mensagem: "Livros adicionados com sucesso!"

  Cenário: Editar um livro existente
    Dado que estou na página de administrador de livros
    E existe o livro "LivroTeste" no catálogo
    Quando eu edito os detalhes do livro "LivroTeste"
    Então deve aparecer uma mensagem: "Livro atualizado  com sucesso!"

  Cenário: Remover um livro existente
    Dado que estou na página de administrador de livros
    E existe o livro "LivroTeste" no catálogo
    Quando eu removo o livro "LivroTeste"
    Então deve aparecer uma mensagem: "Livro excluído com sucesso!" 
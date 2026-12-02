# language: pt
Funcionalidade: Administrar livros no hub de leitura
  Como um administrador do sistema hub de leitura
  Quero adicionar, editar e remover livros
  Para que eu possa manter o catálogo de livros atualizado

  Cenário: Adicionar um novo livro
    Dado que estou na página de administrador de livros
    Quando eu adiciono um novo livro com os dados obrigatórios
    Então deve aparecer uma mensagem: "Livro adicionado com sucesso!"

  Cenário: Editar um livro existente
    Dado que estou na página de administrador de livros
    E existe o livro "1984" no catálogo
    Quando eu edito os detalhes do livro "1984"
    Então deve aparecer uma mensagem: "Livro atualizado com sucesso!"
    
  Cenário: Remover um livro existente
    Dado que estou na página de administrador de livros
    E existe o livro "Teste de Livro - para deletar" no catálogo
    Quando eu removo o livro "Teste de Livro - para deletar"
    Então deve aparecer uma mensagem: "Livro excluído com sucesso!"

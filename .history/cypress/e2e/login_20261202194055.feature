# language: pt

Funcionalidade: Autenticação no Hub de Leitura
  Como um usuário do sistema
  Quero realizar login com minhas credenciais
  Para acessar as funcionalidades da plataforma

  Cenário: Login com credenciais válidas
    Dado que estou na página de login
    Quando realizo login com o email "admin@biblioteca.com" e a senha "admin123"
    Então devo ser direcionado para o painel administrativo

  Esquema do Cenário: Login com credenciais inválidas
    Dado que estou na página de login
    Quando realizo login com o email "<email>" e a senha "<senha>"
    Então o acesso deve ser negado

    Exemplos:
      | email                 | senha       |
      | admin@biblioteca.com  | senhaerrada |
      | inexistente@teste.com | admin123    |
      | invalido@teste.com    | senhaerrada |
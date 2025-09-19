# Projeto Xhopii

## Integrantes

- **Nome:**  Inserir nome completo
  **RA:** Inserir o RA

  /projeto-xhopii
├── controllers/
│   ├── authController.js    (Para o login)
│   ├── clienteController.js
│   ├── funcionarioController.js
│   └── produtoController.js
├── models/
│   ├── clienteModel.js
│   ├── funcionarioModel.js
│   └── produtoModel.js
├── public/
│   ├── css/
│   │   └── style.css
│   ├── img/
│   │   └── ...
│   └── ...
├── routes/
│   ├── authRoutes.js
│   ├── clienteRoutes.js
│   ├── funcionarioRoutes.js
│   └── produtoRoutes.js
├── views/
│   ├── cadastrar-cliente.html
│   ├── cadastrar-funcionario.html
│   ├── cadastrar-produto.html
│   ├── home.html
│   ├── login.html
│   ├── recuperar-senha.html
│   ├── ver-produto.html
│   ├── visualizar-cliente.ejs
│   └── visualizar-funcionario.html
├── server.js
└── package.json

Projeto Xhopii: API de comércio eletrônico
Visão Geral
Este projeto é uma implementação parcial do sistema de e-commerce "Xhopii". O objetivo principal é criar um back-end robusto e uma API RESTful para gerenciar recursos essenciais, como Clientes, Funcionários e Produtos, utilizando o padrão de arquitetura MVC (Model-View-Controller).

O projeto atende aos requisitos da Atividade Avaliativa da disciplina de Técnicas Avançadas de Programação Web e Mobile da Fatec Presidente Prudente.

Funcionalidades Implementadas
As seguintes funcionalidades obrigatórias foram rompidas em conformidade com as instruções da atividade:


Login e Autenticação: Permite que um usuário faça login com email e senha e seja redirecionado para a página inicial.

Operações CRUD para Recursos com API RESTful:


Cliente: Possibilidade de criação e visualização de clientes.



Funcionário: Possibilidade de criação e visualização de funcionários.



Produto: Possibilidade de criação e visualização de produtos.



Visualização de Dados (EJS): A visualização dos dados do banco de dados para os clientes é feita utilizando o template engine EJS.

Tecnologias Utilizadas
O projeto foi construído utilizando as seguintes tecnologias, conforme o requisito da atividade:


Linguagem: JavaScript


Plataforma: Node.js


Estrutura Web: Express.js


Banco de Dados: MongoDB

ORM: Mongoose (para a interação com o MongoDB)


Mecanismo de modelo: EJS (JavaScript incorporado)

Estilização: CSS (personalizado)

Estrutura do Projeto (Padrão MVC)
A estrutura de diretórios foi organizada para seguir o padrão MVC, promovendo a separação de responsabilidades:

/projeto-xhopii
├── controllers/      # Contém a lógica de negócio (CRUD)
├── models/           # Define o esquema e a estrutura dos dados
├── public/           # Arquivos estáticos (CSS, imagens, fontes)
├── routes/           # Define os endpoints da API e a navegação
├── views/            # Arquivos HTML e EJS para a interface do usuário
├── .gitignore        # (Recomendado)
├── package.json      # Lista as dependências e scripts do projeto
└── server.js         # O ponto de entrada da aplicação
Como Instalar e Rodar o Projeto
Siga os passos abaixo para colocar o projeto em funcionamento.

Pré-requisitos
Node.js e npm (gerenciador de pacotes) instalados.

Servidor MongoDB local em execução na porta padrão.
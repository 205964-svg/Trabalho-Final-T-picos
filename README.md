Sistema de Gerenciamento de Projetos e Tarefas

Tecnologias Utilizadas
Back-end: Node.js, Express, Prisma ORM, SQLite, JWT (JSON Web Token), Bcrypt, Jest, Supertest
Front-end: React, Vite, Axios, React Router DOM, React Bootstrap, React Bootstrap Icons, Cypress

Como Rodar o Projeto
Pré-requisitos

Instalar:

Node.js (versão 18 ou superior)
NPM

Configurar o Back-end > Acesse a pasta > cd backend

Instale as dependências: npm install

Configure o arquivo .env:

DATABASE_URL="file:./dev.db"
JWT_SECRET=meusegredo123

Execute as migrações do banco: npx prisma migrate dev

Inicie o servidor: npm run dev

O back-end ficará disponível em: http://localhost:3000

Configurar o Front-end

Abra outro terminal > Acesse a pasta > cd frontend > Instale as dependências > npm install

Inicie a aplicação: npm run dev

O front-end ficará disponível em: http://localhost:5173

Testes Automatizados

Back-end - Executar: "cd backend" e "npm test"

Os testes utilizam: Jest e Supertest

Front-end: Executar: "cd frontend" e "npx cypress open"

Os testes utilizam: Cypress


Usuário: gabriel@email.com
Senha: 123456

Sistema sem cadastro de usuário, apenas validação e login

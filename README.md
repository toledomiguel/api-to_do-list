# API de Gerenciamento de Tarefas (To-do List)

Este projeto é uma API REST simples desenvolvida em Node.js e Express para gerenciar uma lista de tarefas, com operações de CRUD (Create, Read, Update, Delete).  
Trabalho de Recuperação - Desenvolvimento Web.

## Pré-requisitos

- Node.js instalado (versão 14 ou superior)
- Postman ou similar para testar as rotas

## Como executar o projeto

1. **Clone ou baixe o projeto** em uma pasta local.

2. **Abra o terminal** na pasta do projeto.

3. **Instale as dependências**:
   npm install

4. **Inicie o servidor**:
   npm start
   Ou, para desenvolvimento com auto-reload:
   npm run dev

5. O servidor estará rodando em http://localhost:3000.

## Rotas da API

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | /tarefas | Retorna todas as tarefas |
| POST | /tarefas | Cria uma nova tarefa |
| PUT | /tarefas/:id | Atualiza uma tarefa existente |
| DELETE | /tarefas/:id | Exclui uma tarefa |

### Exemplo de JSON para POST e PUT

{
  "descricao": "Estudar Node.js"
}

Para PUT, você pode enviar também:
{
  "descricao": "Estudar Express",
  "concluida": true
}

## Como testar no Postman

1. Abra o Postman.
2. Configure o método e a URL conforme a rota desejada.
3. Para POST e PUT, vá em Body → raw → JSON e insira o JSON conforme exemplo acima.
4. Envie a requisição e verifique a resposta.

### Exemplos de URLs:
- GET: http://localhost:3000/tarefas
- POST: http://localhost:3000/tarefas
- PUT: http://localhost:3000/tarefas/1
- DELETE: http://localhost:3000/tarefas/1

## Prints das Rotas no Postman

Veja na pasta prints/ os screenshots de cada operação testada.

---

**Desenvolvido por:** Luiz Miguel de Toledo
**Data de entrega:** 25/09/2025
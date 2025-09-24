const express = require('express');
const app = express();
const PORT = 3000;


app.use(express.json());

//  para armazenar tarefas
let tarefas = [];
let idCounter = 1;

// Rota GET /tarefas - Para listar todas as tarefas
app.get('/tarefas', (req, res) => {
  res.json(tarefas);
});

// Rota POST /tarefas - Para criar uma nova tarefa
app.post('/tarefas', (req, res) => {
  const { descricao } = req.body;
  if (!descricao) {
    return res.status(400).json({ erro: 'Descrição é obrigatória' });
  }
  const novaTarefa = {
    id: idCounter++,
    descricao,
    concluida: false
  };
  tarefas.push(novaTarefa);
  res.status(201).json(novaTarefa);
});

// Rota PUT /tarefas/:id - Atualizar uma tarefa
app.put('/tarefas/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { descricao, concluida } = req.body;
  const tarefa = tarefas.find(t => t.id === id);
  if (!tarefa) {
    return res.status(404).json({ erro: 'Tarefa não encontrada' });
  }
  if (descricao !== undefined) tarefa.descricao = descricao;
  if (concluida !== undefined) tarefa.concluida = concluida;
  res.json(tarefa);
});

// Rota DELETE /tarefas/:id - Excluir uma tarefa
app.delete('/tarefas/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = tarefas.findIndex(t => t.id === id);
  if (index === -1) {
    return res.status(404).json({ erro: 'Tarefa não encontrada' });
  }
  tarefas.splice(index, 1);
  res.status(204).send();
});

// Para iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
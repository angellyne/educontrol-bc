const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Importando as rotas separadas
app.use('/api/escolas', require('./routes/escolas'));
app.use('/api/professores', require('./routes/professores'));
app.use('/api/disciplinas', require('./routes/disciplinas'));
app.use('/api/turmas', require('./routes/turmas'));
app.use('/api/alunos', require('./routes/alunos'));
app.use('/api/responsaveis', require('./routes/responsaveis'));

// Rota principal só para testar se o servidor está de pé
app.get('/', (req, res) => {
    res.json({ mensagem: "Servidor EduControl funcionando!" });
});

// Inicia o servidor na porta 3000
app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});

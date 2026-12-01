const express = require('express');
const router = express.Router();
const db = require('../db');

// Listar disciplinas
router.get('/', (req, res) => {
    db.query('SELECT * FROM disciplina', (erro, resultados) => {
        if (erro) {
            console.log(erro);
            res.status(500).send("Erro ao buscar disciplinas");
        } else {
            res.json(resultados);
        }
    });
});

// Cadastrar disciplina
router.post('/', (req, res) => {
    const { nome, carga } = req.body;
    
    // O banco espera 'carga_horaria', então passamos o valor de 'carga' para ele
    const sql = 'INSERT INTO disciplina (nome, carga_horaria) VALUES (?, ?)';
    
    db.query(sql, [nome, carga], (erro, resultado) => {
        if (erro) {
            console.log(erro);
            res.status(500).send("Erro ao cadastrar");
        } else {
            res.json({ mensagem: "Disciplina cadastrada com sucesso!" });
        }
    });
});

// Excluir disciplina
router.delete('/:id', (req, res) => {
    const id = req.params.id;
    
    db.query('DELETE FROM disciplina WHERE id_disciplina = ?', [id], (erro, resultado) => {
        if (erro) {
            console.log(erro);
            res.status(500).send("Erro ao excluir");
        } else {
            res.json({ mensagem: "Disciplina excluída!" });
        }
    });
});

module.exports = router;

const express = require('express');
const router = express.Router();
const db = require('../db');

// Rota para LISTAR escolas
router.get('/', (req, res) => {
    db.query('SELECT * FROM escola', (erro, resultados) => {
        if (erro) {
            res.status(500).send("Erro ao buscar escolas");
        } else {
            res.json(resultados);
        }
    });
});

// Rota para CADASTRAR escola
router.post('/', (req, res) => {
    const { nome, endereco, cnpj, telefone } = req.body;
    
    const sql = 'INSERT INTO escola (nome, endereco, cnpj, telefone) VALUES (?, ?, ?, ?)';
    
    db.query(sql, [nome, endereco, cnpj, telefone], (erro, resultado) => {
        if (erro) {
            res.status(500).send("Erro ao cadastrar");
        } else {
            res.json({ mensagem: "Escola cadastrada com sucesso!" });
        }
    });
});

// Rota para EXCLUIR escola
router.delete('/:id', (req, res) => {
    const id = req.params.id;
    db.query('DELETE FROM escola WHERE id_escola = ?', [id], (erro, resultado) => {
        if (erro) {
            res.status(500).send("Erro ao excluir");
        } else {
            res.json({ mensagem: "Escola excluída!" });
        }
    });
});

module.exports = router;

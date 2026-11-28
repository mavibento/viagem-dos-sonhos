const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // Coloque sua senha do MySQL aqui para testar localmente
    database: 'viagem_sonhos_db'
});

db.connect((err) => {
    if (err) {
        console.error('Erro ao conectar no MySQL:', err.message);
        return;
    }
    console.log('Conectado ao banco MySQL viagem_sonhos_db!');
});

// Rota para salvar orçamentos calculados no simulador
app.post('/api/orcamentos', (req, res) => {
    const { destino, dias, viajantes, valor_total } = req.body;
    const sql = 'INSERT INTO orcamentos (destino, dias, viajantes, valor_total) VALUES (?, ?, ?, ?)';

    db.query(sql, [destino, dias, viajantes, valor_total], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ erro: 'Erro ao salvar orçamento.' });
        }
        res.status(201).json({ mensagem: 'Orçamento salvo no banco!', id: result.insertId });
    });
});

// Rota para salvar contatos do formulário
app.post('/api/contatos', (req, res) => {
    const { nome, email, mensagem } = req.body;
    const sql = 'INSERT INTO contatos (nome, email, mensagem) VALUES (?, ?, ?)';

    db.query(sql, [nome, email, mensagem], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ erro: 'Erro ao salvar contato.' });
        }
        res.status(201).json({ mensagem: 'Contato registrado com sucesso!', id: result.insertId });
    });
});

app.listen(3001, () => {
    console.log('Servidor Viagem dos Sonhos rodando em http://localhost:3001');
});

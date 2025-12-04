const db = require('../database');

module.exports = {

    // GET /produtos
    index(req, res) {
        db.all("SELECT * FROM produtos", [], (err, rows) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            res.status(200).json({
                total: rows.length,
                produtos: rows
            });
        });
    },

    // POST /produtos
    create(req, res) {
        const { nome, preco } = req.body;

        if (!nome || !preco) {
            return res.status(400).json({
                error: "Nome e preço são obrigatórios."
            });
        }

        const query = `
            INSERT INTO produtos (nome, preco)
            VALUES (?, ?)
        `;

        db.run(query, [nome, preco], function (err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            return res.status(201).json({
                id: this.lastID,
                nome,
                preco
            });
        });
    },

    // PUT /produtos/:id
    update(req, res) {
        const { id } = req.params;
        const { nome, preco } = req.body;

        if (!nome || !preco) {
            return res.status(400).json({
                error: "Nome e preço são obrigatórios."
            });
        }

        const query = `
            UPDATE produtos
            SET nome = ?, preco = ?
            WHERE id = ?
        `;

        db.run(query, [nome, preco, id], function (err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            if (this.changes === 0) {
                return res.status(404).json({
                    error: "Produto não encontrado."
                });
            }

            return res.status(200).json({ id, nome, preco });
        });
    },

    // DELETE /produtos/:id
    delete(req, res) {
        const { id } = req.params;

        const query = `
            DELETE FROM produtos
            WHERE id = ?
        `;

        db.run(query, [id], function(err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            if (this.changes === 0) {
                return res.status(404).json({
                    error: "Produto não encontrado."
                });
            }

            return res.status(200).json({
                message: `Produto com ID ${id} foi removido com sucesso.`
            });
        });
    }

};

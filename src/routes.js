const express = require('express');
const router = express.Router();

const ProdutoController = require('./controllers/ProdutoController');

// Routers para utilizados no prova
router.get('/produtos', ProdutoController.index);
router.post('/produtos', ProdutoController.create);
router.put('/produtos/:id', ProdutoController.update);
router.delete('/produtos/:id', ProdutoController.delete);



module.exports = router;


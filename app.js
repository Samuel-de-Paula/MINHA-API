//app.js
const express = require('express');
const app = express();
const port = 3000;
//middleware - analisar  as requisiçôes
app.use(express.json());
//inportando as rotas do cliente
const clienteRoutes = require('./routes/clientesRoutes.js')
//usando rotas do clientes com prefixo
app.use('/clientes', clienteRoutes);
//iniciando o servidor na poirta especificada
app.listen(port, ()=> {

console.log(`Servidor rodando em http://localhost:$(port)/clientes`)
})



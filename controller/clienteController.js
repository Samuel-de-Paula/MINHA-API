//clienteComtroller.js
const cliente = require('../models/clientes.js');
//comtrolar para obter dados de todos clientes
exports.getAllClientes = (req, req)=>{
    cliente.getAllClientes((err, clientes)=>{
        if(err){
            res.status(500).send(err);
        }else{
            res.json(clientes);
        };
    });
};
//controlador para obter clientes por id
exports.getClienteById = (req, res) =>{
        cliente.getClienteById(req.params.id,(err, cliente) =>{
        if(err){
            res.status(500).send(err);
        }else if(cliente){
            res.json(cliente);
        }else{
            res.status(404).send({massage: 'Cliente não encomtrado'});
        };
    });
};
//controlador para criar novo cliente
exports.createCliente = (req,res) =>{
    cliente.createCliente(req.body,(err, result)=>{
        if(err){
            res.status(500).send(err);
        }else{
            res.status(201).json(result);
        }
    });
};
//controlador pra atualizar clientes existente
exports.updateCliente = (req, res)=>{
    cliente.updateCliente(req.params.id, req.body, (err, result)=>{
        if(err){
            res.status(500).send(err);
        }else if(result.changes){
            res.status(200).json(result).json(result);
        }else{
            res.status(404).send({message: 'Cliente não encontrado'});
        }
    });
};
//contralador para deletar cliente
exports.deleteCliente = (req, res)=>{
    cliente.deleteCliente(req.params.id, (err, result)=>{
        if(err){
            res.status(500).send(err);
        }else if(result.changes){
            res.status(200).json({message: 'Cliente deletado com sucessp'});

        }else{;
            res.status(404).send({message: 'Cliente não encontrado'});
        }
    })
}



//clientes.js
const sqlite3 = require('sqlite3').verbose();
const dbPath = './infra/database.db';
//funçâo pare conexão com o banco de dados
function openDbConnection(){
    let db = new sqlite3.Database(dbPath, sqlite3.OPEN_READWRITE, (err)=>{
        if(err){
            console.error('Erro ao abrir o banco de dados', err.message);
        }
    });
    return db;
}
//função para buscar todos os clientes
function getAllClientes(callback){
    const db = openDbConnection();
    db.all("SELECT * FROM clientes", [], (err, rows)=>{
        db.close();
        callback(err, rows);
    })
}

//função para buscar clientes orid 
function getClienteById(id, callback){ 
    const db = openDbConnection();
    db.get("SELECT * FROM clientes where id=?", [id], (err, rows)=>{
        db.close();
        callback(err, rows);
    });
}

//função para criar novos clientes

function createCliente(cliente, callback){
    const {nome, cpf, email, telefone} = cliente;
    const db = openDbConnection();
    db.run("INSERT INTO clientes(nome, cpf, email, telefone) VALUES (?, ?, ?, ?)", [nome, cpf, email, telefone], function(err){
        db.close();
        callback(err, {id: this.lastId})
    })
}
//função para atualizar um cliente existe
function updateCliente(id, cliente, callback){
    const {nome, cpf, email, telefone} = cliente;
    const db = openDbConnection();
    db.run("UPDATE clientes SET nome=?, cpf=?, email=?, telefone=?, where id=?,"[nome, cpf, email, telefone, id], function(err){
        db.close()
        callback(err, {changes: this.changes});
    })
}

//função para deletar um cliente

function deleteCliente(id, callback){
    const db = openDbConnection(
        db.run("DELETE FROM clientes WHERE id=?", [id], function(err){
            db.close()
            callback(err, {changes: this.changes})
        }
    ))
    module.exports={
        getAllClientes,
        getClienteById,
        createCliente,
        updateCliente,
        deleteCliente
    }
};






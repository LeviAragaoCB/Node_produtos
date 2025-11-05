import express from 'express'
import pg from 'pg'
const app = express()
const { Pool, Client } = pg

const pool = new Pool({
    host: 'localhost',
    port: '5433',
    user: 'postgres',
    password: '123',
    database: 'products_api'
});

try {
    await pool.connect();
    console.log('Conectado ao BD com sucesso!');
} catch (error) {
    console.log('Erro ao conectar ao de dados:', error)
    // console.log('Erro ao conectar ao de dados: ${error}')
}

/* Fazer um select para testar a conexão */

const result = await pool.query('SELECT * FROM produtos');
console.log(`Resultado ${result.rows}`);


/* Criando uma api com express */
app.get('/', (req, res) => {
    res.send('Servidor Rodando!')
})

//Inserindo tabela
app.post('/produto', (req, res) => {
    const result = pool.query('INSERT * INTO produtos');
    res.send(result.rows);
})

//Monstrando tabela
app.get('/produtos', (req, res) => {
    const result = pool.query('SELECT * FROM produtos');
    res.send(result.rows);
})

//Atualizando tabela
app.put('/produto/:id', (req, res) => {
    const result = pool.query('UPDATE * SET produtos');
    res.send(result.rows);
})

//Deletando tabela
app.delete('/produto/:id', (req, res) => {
    const result = pool.query('DELETE * FROM produtos');
    res.send(result.rows);
})

app.listen(5000)
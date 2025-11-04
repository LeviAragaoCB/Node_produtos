import pg from 'pg'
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
console.log(`Resultado ${result}`);


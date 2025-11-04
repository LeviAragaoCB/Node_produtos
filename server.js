import pg from 'pg'
const { Pool, Client } = pg

const pool = new Pool({
    host: 'localhost',
    port: '5433',
    user: 'postgres',
    password: "123"
});

try {
    await pool.connect();
    console.log('Conectado ao BD com sucesso!');
} catch (error) {
    console.log('Erro ao conectar ao de dados:', error)
    // console.log('Erro ao conectar ao de dados: ${error}')
}
import express from 'express'
import pg from 'pg'
const app = express()
const { Pool } = pg

const pool = new Pool({
    host: 'localhost',
    port: '5432 ',
    user: 'postgres',
    password: '123',
    database: 'products_api'
});

// Middleware para permitir JSON
app.use(express.json());

try {
    await pool.connect();
    console.log('Conectado ao BD com sucesso!');
} catch (error) {
    console.log('Erro ao conectar ao de dados:', error)
    // console.log('Erro ao conectar ao de dados: ${error}')
}

/* Fazer um select para testar a conexão */

/* const result = await pool.query('SELECT * FROM produtos');
console.log(`Resultado ${result.rows}`); */


/* Criando uma api com express */
app.get('/', (req, res) => {
    res.send('Servidor Rodando!')
})

// Listar produtos
app.get('/produtos', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM produtos');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

//Listar por id
app.get('/produto/:id', async (req, res) => {
    try {
        const id = req.params.id

        const result = await pool.query('SELECT * FROM produtos WHERE id = $1', [id]);
        res.status(200).json(result.rows[0])
    } catch (error) {
        res.status(500).json({erro: error.messege})
    }
})

// Adicionar produto
app.post('/produto', async (req, res) => {
  const { nome, preco } = req.body; //const payload = req.body
  
  try {
    const result = await pool.query(
      'INSERT INTO produtos (nome, preco) VALUES ($1, $2) RETURNING *',
      [nome, preco] //[payload.nome, payload]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

// Atualizar produto
app.put('/produto/:id', async (req, res) => {
  const { id } = req.params;
  const { nome, preco } = req.body;
  try {
    const result = await pool.query(
      'UPDATE produtos SET nome=$1, preco=$2 WHERE id=$3 RETURNING *',
      [nome, preco, id]
    );
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

// Deletar produto
app.delete('/produto/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM produtos WHERE id=$1', [id]);
    res.sendStatus(204);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});


app.listen(5000)
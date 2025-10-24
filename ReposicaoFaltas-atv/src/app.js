import express from 'express';
import cors from 'cors';
import { sequelize } from './database/database.js';
import productRoutes from './routes/products.js';

const app = express();

app.use(cors());
app.use(express.json());

sequelize.authenticate()
  .then(() => {
    console.log('Conexão com o banco de dados estabelecida com sucesso.');
  })
  .catch(err => {
    console.error('Erro ao conectar com o banco de dados:', err);
  });

sequelize.sync()
  .then(() => {
    console.log('Tabelas sincronizadas com sucesso.');
  })
  .catch(err => {
    console.error('Erro ao sincronizar tabelas:', err);
  });

app.use('/api/products', productRoutes);

export default app;
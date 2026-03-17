const { Pool } = require('pg');
require('dotenv').config();

// Configuración del pool usando las variables del .env
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

// Toda consulta SQL debe pasar por aquí
module.exports = {
  query: (text, params) => pool.query(text, params),
};
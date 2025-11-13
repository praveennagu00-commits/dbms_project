const mysql = require('mysql2');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'shoe_store',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true
});

const promisePool = pool.promise();

// Test the connection
promisePool.query('SELECT 1')
  .then(() => console.log('✓ Database connected successfully'))
  .catch(err => {
    console.error('✗ Database connection error:', err.message);
    console.error('Current DB Config - Host:', process.env.DB_HOST, 'User:', process.env.DB_USER, 'DB:', process.env.DB_NAME);
    console.error('\n⚠️  Please check your MySQL credentials in the .env file');
  });

module.exports = promisePool;


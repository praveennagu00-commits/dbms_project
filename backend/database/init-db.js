const mysql = require('mysql2');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

// Read the schema file
const schemaPath = path.join(__dirname, 'schema.sql');
const schemaSql = fs.readFileSync(schemaPath, 'utf8');

console.log('DB Config:', {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  hasPassword: !!process.env.DB_PASSWORD
});

// Create connection without database first
const connection = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  multipleStatements: true
});

connection.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL:', err.message);
    process.exit(1);
  }
  console.log('✓ Connected to MySQL');

  // Execute the schema
  connection.query(schemaSql, (error, results) => {
    if (error) {
      console.error('Error executing schema:', error.message);
      connection.end();
      process.exit(1);
    }
    console.log('✓ Database schema created successfully!');
    console.log('✓ Tables created: Products, Customers, Employees, Suppliers, Orders, Sales');
    connection.end();
    process.exit(0);
  });
});

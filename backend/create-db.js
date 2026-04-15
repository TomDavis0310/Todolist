// create-db.js - create 'tododb' database using node-postgres
// Usage: node create-db.js
const { Client } = require('pg');

(async () => {
  const client = new Client({
    host: '127.0.0.1',
    port: 5432,
    user: 'postgres',
    password: '123456'
  });

  try {
    await client.connect();
    // Check if database exists
    const res = await client.query("SELECT 1 FROM pg_database WHERE datname='tododb'");
    if (res.rowCount === 0) {
      await client.query('CREATE DATABASE tododb');
      console.log('Database tododb created');
    } else {
      console.log('Database tododb already exists');
    }
    await client.end();
  } catch (e) {
    console.error('Error creating database:', e.message || e);
    process.exit(1);
  }
})();

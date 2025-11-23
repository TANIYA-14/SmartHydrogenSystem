const { Pool } = require('pg')

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/smart_hydrogen'
})

async function init() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS transport_logs (
        id SERIAL PRIMARY KEY,
        source TEXT,
        destination TEXT,
        distance NUMERIC,
        cost NUMERIC,
        time NUMERIC,
        created_at TIMESTAMP DEFAULT NOW()
      );
    `)
  } catch (e) {
    console.warn('DB init failed:', e?.message)
  }
}

async function logTransport({ source, destination, distance, cost, time }) {
  await init()
  try {
    await pool.query(
      'INSERT INTO transport_logs(source, destination, distance, cost, time) VALUES($1,$2,$3,$4,$5)',
      [source, destination, distance, cost, time]
    )
  } catch (e) {
    console.warn('Insert log failed:', e?.message)
  }
}

module.exports = { pool, init, logTransport }
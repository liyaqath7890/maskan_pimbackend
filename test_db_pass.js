import pg from 'pg';
const { Client } = pg;

async function testDatabase() {
  const client = new Client({
    host: '127.0.0.1',
    port: 5432,
    user: 'postgres',
    password: 'Liyaqath@7890',
    database: 'Pim_Maskan'
  });

  try {
    await client.connect();
    console.log('Connected to Pim_Maskan.');
    const res = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      ORDER BY table_name;
    `);
    console.log('Tables in Pim_Maskan:');
    res.rows.forEach(row => console.log(`- ${row.table_name}`));
    await client.end();
  } catch (err) {
    console.log(`Error: ${err.message}`);
  }
}

testDatabase();

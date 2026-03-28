const db = require('./config/db');

async function testDB() {
  if (process.env.NODE_ENV === 'test') {
    console.log('Skip DB test in CI');
    process.exit(0);
  }
  // try {
  //   const [rows] = await db.query('SELECT 1 + 1 AS result');
  //   console.log(rows);
  // } catch (err) {
  //   console.error(err);
  // }
}

testDB();
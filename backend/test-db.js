import pool from "./config/db.js";

async function testConnection() {
  try {
    const result = await pool.query("SELECT NOW()");
    console.log("✅ Database Connected!");
    console.log(result.rows);
  } catch (err) {
    console.error("❌ Database Connection Failed");
    console.error(err.message);
  } finally {
    await pool.end();
  }
}

testConnection();
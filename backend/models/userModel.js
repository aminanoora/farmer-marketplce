import pool from "../config/db.js";

export async function findUserByEmail(email) {
  const result = await pool.query(
    "SELECT * FROM users WHERE email = $1",
    [email]
  );

  return result.rows[0];
}

export async function createUser(full_name, email, hashedPassword, phone) {
  const result = await pool.query(
    `INSERT INTO users(full_name,email,password,phone)
     VALUES($1,$2,$3,$4)
     RETURNING id,full_name,email,phone,created_at`,
    [full_name, email, hashedPassword,phone]
  );

  return result.rows[0];
}
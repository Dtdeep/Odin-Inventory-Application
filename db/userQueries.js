import pool from "./pool.js";

export const findUserByEmail = async (email) => {
  const { rows } = await pool.query(
    "SELECT * from users where user_name = $1",
    [email],
  );

  return rows[0];
};

export const findUserById = async (userId) => {
  const { rows } = await pool.query("SELECT * FROM users where user_id = $1", [
    userId,
  ]);
  return rows[0];
};

export const insertNewUser = async (firstName, lastName, email, phashword) => {
  await pool.query(
    "INSERT INTO users(first_name,last_name,user_name,phashword) VALUES ($1,$2,$3,$4)",
    [firstName, lastName, email, phashword],
  );
};

export const updateToMember = async (userId) => {
  await pool.query(
    "UPDATE users SET membership_status = 'member' WHERE user_id = $1",
    [userId],
  );
};

export const updateToAdmin = async (userId) => {
  await pool.query(
    "UPDATE users SET membership_status = 'admin' WHERE user_id = $1",
    [userId],
  );
};

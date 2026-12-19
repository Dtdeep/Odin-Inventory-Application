import pool from "./pool.js";

export const findUserByEmail = async (email) => {
  const { rows } = await pool.query(
    "SELECT user_name from users where user_name = $1",
    [email],
  );

  return rows[0];
};

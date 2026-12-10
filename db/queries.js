import pool from "./pool.js";

export const selectAllCategories = async () => {
  const { rows } = await pool.query("SELECT * FROM cat_pattern;");
  return rows;
};

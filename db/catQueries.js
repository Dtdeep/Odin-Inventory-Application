import pool from "./pool.js";

export const selectSpecificCat = async (catId) => {
  const { rows } = await pool.query("SELECT * FROM cat WHERE cat_id = $1", [
    catId,
  ]);

  return rows;
};

export const selectAllCatChild = async (motherId) => {
  const { rows } = await pool.query("SELECT * FROM cat WHERE mother_id = $1", [
    motherId,
  ]);

  return rows;
};

export const selectAllFemaleCats = async () => {
  const { rows } = await pool.query("SELECT * FROM cat WHERE sex = 'female'");
  return rows;
};

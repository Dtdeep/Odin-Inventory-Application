import { query } from "express-validator";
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

export const insertNewCat = async (
  catName,
  birthDate,
  sex,
  isAlive,
  personality,
  catPatternId,
  motherId,
) => {
  await pool.query(
    "INSERT INTO cat(cat_name,birth_date,sex,isalive,personality,cat_pattern_id,mother_id) VALUES ($1,$2,$3,$4,$5,$6,$7)",
    [catName, birthDate, sex, isAlive, personality, catPatternId, motherId],
  );
};

export const updateCat = async (
  catId,
  catName,
  birthDate,
  sex,
  isAlive,
  personality,
  mother,
  categoryId,
) => {
  console.log(
    "Updating cat",
    catId,
    catName,
    birthDate,
    sex,
    isAlive,
    personality,
    mother,
    categoryId,
  );
  pool.query(
    "UPDATE cat SET cat_name = $2, birth_date = $3, sex = $4, isalive = $5, personality = $6, cat_pattern_id = $7, mother_id = $8 WHERE cat_id = $1",
    [catId, catName, birthDate, sex, isAlive, personality, categoryId, mother],
  );
};



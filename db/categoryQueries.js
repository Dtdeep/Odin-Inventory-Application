import pool from "./pool.js";

export const selectAllCategories = async () => {
  const { rows } = await pool.query(
    `SELECT cp.*,u.user_name as created_by_name 
    FROM cat_pattern as cp 
    LEFT JOIN users AS u 
    ON cp.created_by = u.user_id
    `,
  );
  return rows;
};

export const selectAllCatsInCategory = async (catPatternId) => {
  const { rows } = await pool.query(
    `SELECT c.*, cm.cat_name AS mother,u.user_name as created_by_name
    FROM cat AS c 
    INNER JOIN cat_pattern as cp 
    ON c.cat_pattern_id = cp.cat_pattern_id 
    LEFT JOIN cat AS cm 
    ON cm.cat_id = c.mother_id 
    LEFT JOIN users as u
    ON c.created_by = u.user_id
    WHERE cp.cat_pattern_id = $1`,
    [catPatternId],
  );

  return rows;
};

export const selectAllCatsWNoCategory = async () => {
  const { rows } = await pool.query(
    `SELECT c.*,cm.cat_name AS mother,u.user_name as created_by_name 
    FROM cat AS c 
    LEFT JOIN cat AS cm 
    ON c.mother_id = cm.cat_id  
    LEFT JOIN users as u
    ON c.created_by = u.user_id
    WHERE c.cat_pattern_id IS NULL`,
  );

  return rows;
};

export const selectCatPattern = async (catPatternId) => {
  const { rows } = await pool.query(
    "SELECT * FROM cat_pattern where cat_pattern_id = $1",
    [catPatternId],
  );
  return rows;
};

export const insertNewCategory = async (
  patternName,
  patternDescription,
  createdbyId,
) => {
  await pool.query(
    "INSERT INTO cat_pattern(pattern_name,description,created_by) VALUES ($1,$2,$3)",
    [patternName, patternDescription, createdbyId],
  );
};

export const deleteCategory = async (categoryId) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");
    await client.query(
      "UPDATE cat SET cat_pattern_id = null WHERE cat_pattern_id = $1",
      [categoryId],
    );
    await client.query("DELETE FROM cat_pattern WHERE cat_pattern_id = $1", [
      categoryId,
    ]);
    client.query("COMMIT");
  } catch (e) {
    client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
};

export const updateCategory = async (newName, newDescription, categoryId) => {
  await pool.query(
    "UPDATE cat_pattern SET pattern_name = $1, description=$2 WHERE cat_pattern_id = $3",
    [newName, newDescription, categoryId],
  );
};

export const selectCategory = async (patternId) => {
  const { rows } = await pool.query(
    "SELECT * FROM cat_pattern where cat_pattern_id = $1",
    [patternId],
  );
  return rows[0];
};

import * as queries from "../db/queries.js";

export const getAllCategories = async (req, res) => {
  const allCategories = await queries.selectAllCategories();
  console.table(allCategories);
  res.render("index", { title: "Categories", categories: allCategories });
};

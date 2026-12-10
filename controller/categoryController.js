import * as queries from "../db/queries.js";

export const getAllCategories = async (req, res) => {
  const allCategories = await queries.selectAllCategories();
  console.table(allCategories);
  res.render("index", { title: "Categories", categories: allCategories });
};

export const getAllCatsInCategory = async (req, res) => {
  const catPatternId = req.params.catpatternid; //this needs express-validator to validate that this is a number
  console.log(catPatternId);
  const allCatsInCategory = await queries.selectAllCatsInCategory(catPatternId);
  const category = await queries.selectCatPattern(catPatternId);
  console.table(allCatsInCategory);
  console.table(category[0].pattern_name);
  res.render("category", {
    categoryName: category[0].pattern_name,
    allCatsInCategory: allCatsInCategory,
  });
};

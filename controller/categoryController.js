import * as queries from "../db/queries.js";
import { query, body, matchedData, validationResult } from "express-validator";

const validateCategory = [
  body("patternName")
    .trim()
    .notEmpty()
    .withMessage("Pattern Name is Required")
    .isLength({ min: 1, max: 256 })
    .withMessage("Pattern Name should be between 1 and 256 characters"),
  ,
  body("patternDescription")
    .trim()
    .notEmpty()
    .withMessage("Pattern Description is Required")
    .isLength({ min: 1, max: 1024 })
    .withMessage("Pattern Description should be between 1 and 1024 characters"),
];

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
    category: category,
    allCatsInCategory: allCatsInCategory,
  });
};

export const getCreateCategoryForm = async (req, res) => {
  res.render("createCategoryForm");
};

export const createCategory = [
  validateCategory,
  async (req, res) => {
    const errors = validationResult(req);
    const { patternName, patternDescription } = matchedData(req);

    if (!errors.isEmpty()) {
      res.status(400).render("createCategoryForm", {
        patternName: patternName,
        patternDescription: patternDescription,
        errors: errors.array(),
      });
      return;
    }
    await queries.insertNewCategory(patternName, patternDescription);
    res.redirect("/");
  },
];

export const deleteCategory = async (req, res) => {
  const categoryIdToDelete = req.params.catpatternid;
  queries.deleteCategory(categoryIdToDelete);
  console.log("Success!");
  res.sendStatus(204);
};

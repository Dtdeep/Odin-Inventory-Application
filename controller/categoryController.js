import * as categoryQueries from "../db/categoryQueries.js";
import { format } from "date-fns";
import {
  param,
  query,
  body,
  matchedData,
  validationResult,
} from "express-validator";

const validateCreateCategory = [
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

const validateGetCategory = [
  param("catpatternid")
    .isNumeric()
    .withMessage("Not Allowed should be numeric"),
];

export const getAllCategories = async (req, res) => {
  const allCategories = await categoryQueries.selectAllCategories();
  const allCatsNoCategory = await categoryQueries.selectAllCatsWNoCategory();
  console.log("All cats with no category!");
  console.table(allCatsNoCategory);
  console.table(allCategories);
  res.render("index", {
    title: "Categories",
    categories: allCategories,
    allCatsNoCategory,
    formatDate: format,
    user: req.user,
  });
};

export const getAllCatsInCategory = [
  validateGetCategory,
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      throw new Error("Not allowed");
    }
    const { catpatternid } = matchedData(req);
    const allCatsInCategory =
      await categoryQueries.selectAllCatsInCategory(catpatternid);
    const category = await categoryQueries.selectCatPattern(catpatternid);
    if (category.length <= 0) {
      throw new Error("Category Not Found");
    }
    console.table(allCatsInCategory);
    console.table(category[0].pattern_name);
    res.render("category", {
      category: category,
      allCatsInCategory: allCatsInCategory,
      formatDate: format,
      user: req.user,
    });
  },
];

export const getCreateCategoryForm = async (req, res) => {
  res.render("createCategoryForm");
};

export const createCategory = [
  validateCreateCategory,
  async (req, res) => {
    const errors = validationResult(req);
    const { patternName, patternDescription } = matchedData(req);
    const userId = req.user.user_id;
    if (!errors.isEmpty()) {
      res.status(400).render("createCategoryForm", {
        patternName: patternName,
        patternDescription: patternDescription,
        errors: errors.array(),
      });
      return;
    }
    await categoryQueries.insertNewCategory(
      patternName,
      patternDescription,
      userId,
    );
    res.redirect("/");
  },
];

export const deleteCategory = async (req, res) => {
  const categoryIdToDelete = req.params.catpatternid;
  categoryQueries.deleteCategory(categoryIdToDelete);
  console.log("Success!");
  res.render("messagePage", { message: "Successfully deleted!" });
};

export const getEditCategoryForm = [
  validateGetCategory,
  async (req, res) => {
    const results = validationResult(req);
    if (!results.isEmpty()) {
      throw new Error("Not allowed");
    }
    const { catpatternid } = matchedData(req);
    const category = await categoryQueries.selectCatPattern(catpatternid);
    if (category.length <= 0) {
      throw new Error("Not Found ");
    }
    console.log("dis the category", catpatternid);
    console.log(category);
    res.render("editCategoryForm", { category: category[0] });
  },
];

export const updateACategory = [
  validateCreateCategory,
  validateGetCategory,
  async (req, res) => {
    const validationAllResults = validationResult(req);
    if (!validationAllResults.isEmpty()) {
      const paramErrors = validationAllResults
        .array()
        .filter((e) => e.location === "params");
      if (paramErrors.length) {
        throw new Error("Not allowed");
      }
      res.status(400).render("editCategoryForm", {
        category: {
          cat_pattern_id: req.params.catpatternid,
          pattern_name: req.body.patternName,
          description: req.body.patternDescription,
        },
        errors: validationAllResults.array(),
      });
      return;
    }
    const { patternName, patternDescription, catpatternid } = matchedData(req);
    await categoryQueries.updateCategory(
      patternName,
      patternDescription,
      catpatternid,
    );
    res.redirect(`/category/${catpatternid}`);
  },
];

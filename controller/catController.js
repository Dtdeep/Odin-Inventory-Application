import { body, query, matchedData, validationResult } from "express-validator";
import * as catQueries from "../db/catQueries.js";
import { selectAllCategories } from "../db/categoryQueries.js";
import { format } from "date-fns";
const validateCatId = [query("catid").notEmpty().isNumeric()];
const validateCatForm = [
  body("catName")
    .trim()
    .notEmpty()
    .withMessage("Cat Name is Required")
    .isLength({ min: 1, max: 128 })
    .withMessage("Cat Name should be below 128 characters"),
  body("birthDate")
    .optional()
    .isDate()
    .withMessage("Should be a Date")
    .isBefore(new Date())
    .withMessage("Date of birth should be before Today"),
];
export const getAllDetailsCat = [
  validateCatId,
  async (req, res) => {
    const result = validationResult(req);
    console.table(result.array());
    if (!result.isEmpty()) {
      throw new Error("Not allowed");
    }
    const { catid } = matchedData(req);
    const specificCat = await catQueries.selectSpecificCat(catid);
    console.table(specificCat);
    // const getAllChild = await ; need pani humanon for now add cat form sa focus
    res.render("catDetails", {
      parentCat: specificCat[0],
      formatDate: format,
    });
  },
];

const renderCatForm = async (res, errors = []) => {
  const [allCategories, allFCats] = await Promise.all([
    selectAllCategories(),
    catQueries.selectAllFemaleCats(),
  ]);
  res.render("catForm", {
    allFCats,
    allCategories,
    errors,
  });
};

export const getCatForm = async (req, res) => {
  renderCatForm(res);
};

export const postCatForm = [
  validateCatForm,
  async (req, res) => {
    const results = validationResult(req);
    if (!results.isEmpty()) {
      renderCatForm(res, results.array());
    }

    // continue diria redirection and catQueries into creating a new cat row but of course continue sa sa validation
  },
];

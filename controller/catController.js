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
    .isLength({ min: 0, max: 128 })
    .withMessage("Cat Name should be below 128 characters"),
  body("birthDate")
    .optional({ values: "falsy" })
    .isDate()
    .withMessage("Birth Date should be a Date")
    .isBefore()
    .withMessage("Date of birth should be before Today"),
  body("sex")
    .optional({ values: "falsy" })
    .isIn(["male", "female"])
    .withMessage("Sex can only be either Male or Female"),
  body("isAlive")
    .optional({ values: "falsy" })
    .isIn(["true", "false"])
    .withMessage("Status can only be alive or in heaven"),
  body("personality")
    .optional({ values: "falsy" })
    .isLength({ min: 0, max: 1024 })
    .withMessage("Personality shoud be below 1024 characters"),
  body("mother")
    .optional({ values: "falsy" })
    .isNumeric()
    .withMessage("Should be a proper Category Id"),
  body("categoryId")
    .optional({ values: "falsy" })
    .isNumeric()
    .withMessage("Should be a proper Mother Id"),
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

const renderCatForm = async (
  res,
  action,
  title,
  errors = [],
  previousValues,
) => {
  const [allCategories, allFCats] = await Promise.all([
    selectAllCategories(),
    catQueries.selectAllFemaleCats(),
  ]);

  res.render("catForm", {
    allFCats,
    allCategories,
    errors,
    action,
    title,
    previousValues,
  });
};

export const getCatForm = async (req, res) => {
  renderCatForm(res, "/cat/create", "Add a new Cat!");
};

export const postCatForm = [
  validateCatForm,
  async (req, res) => {
    const results = validationResult(req);
    if (!results.isEmpty()) {
      renderCatForm(res, "/cat/create", "Add a new Cat!", results.array());
    }
    const {
      catName,
      birthDate,
      sex,
      isAlive,
      personality,
      categoryId,
      mother,
    } = matchedData(req);
    console.log("SUBMITTING");
    console.log(
      catName,
      birthDate,
      sex,
      isAlive,
      personality,
      categoryId,
      mother,
    );
    await catQueries.insertNewCat(
      catName,
      birthDate,
      sex,
      isAlive,
      personality,
      categoryId,
      mother,
    );
    console.log("Inserting Done");
    res.redirect("/");
    // continue diria redirection and catQueries into creating a new cat row but of course continue sa sa validation
  },
];

export const getEditCatForm = async (req, res) => {
  const catId = req.params.catid;
  const currentCatValues = await catQueries.selectSpecificCat(catId);
  // The input type date only accepts the date format of YYYY-MM-DD, the database does that but pg automatically sets Date datatype into a Date object with additional details like timezone
  // so the plan is first turn that into a normal YYYY-MM-DD format using format() from date-fns
  if (currentCatValues.length > 0 && currentCatValues[0].birth_date) {
    currentCatValues[0].birth_date = format(
      currentCatValues[0].birth_date,
      "yyyy-MM-dd",
    );
  }
  console.log("NEW FORMATTED DATE!", currentCatValues);
  renderCatForm(
    res,
    `/cat/${catId}/update`,
    `Edit Cat Detail for ${currentCatValues[0].cat_name}`,
    [],
    currentCatValues[0],
  );
};

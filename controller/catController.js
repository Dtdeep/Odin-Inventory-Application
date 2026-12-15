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
    console.log("The cat's details: ");
    console.table(specificCat);
    const getAllChild = await catQueries.selectAllCatChild(catid);
    console.log("The cat's children: ");

    console.table(getAllChild);

    res.render("catDetails", {
      parentCat: specificCat[0],
      formatDate: format,
      getAllChild,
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
      return;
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

  if (currentCatValues.length > 0 && currentCatValues[0].birth_date) {
    currentCatValues[0].birth_date = format(
      currentCatValues[0].birth_date,
      "yyyy-MM-dd",
    );
  }

  renderCatForm(
    res,
    `/cat/${catId}/update`,
    `Edit Cat Detail for ${currentCatValues[0].cat_name}`,
    [],
    currentCatValues[0],
  );
};

export const postEditCat = [
  validateCatForm,
  async (req, res) => {
    const catId = req.params.catid;
    const [cat] = await catQueries.selectSpecificCat(catId);

    const results = validationResult(req);
    if (!results.isEmpty()) {
      const previousValues = {
        cat_id: cat.cat_id,
        cat_name: req.body.catName,
        birth_date: req.body.birthDate,
        sex: req.body.sex,
        isalive: req.body.isAlive,
        personality: req.body.personality,
        cat_pattern_id: req.body.categoryId,
        mother_id: req.body.mother,
      };
      console.log("previousValue", previousValues);

      renderCatForm(
        res,
        `/cat/${catId}/update`,
        `Edit Cat Detail for ${cat.cat_name}`,
        results.array(),
        previousValues,
      );
      return;
    }
    const {
      catName,
      birthDate,
      sex,
      isAlive,
      personality,
      mother,
      categoryId,
    } = matchedData(req);
    await catQueries.updateCat(
      catId,
      catName,
      birthDate,
      sex,
      isAlive,
      personality,
      mother,
      categoryId,
    );
    res.redirect("/");
    console.log("Done Updating!");
  },
];

export const deleteCat = async (req, res) => {
  if (req.body.password === process.env.PASSWORD) {
    console.log("right password! Deleting", req.body.catId);
    await catQueries.deleteCat(req.body.catId);
    console.log("Finished Deleting!");
    res.redirect("/");
    return;
  }
  console.log("wrong password! redirecting", req.body.catId);

  res.redirect(`/cat?catid=${req.body.catId}`);
};

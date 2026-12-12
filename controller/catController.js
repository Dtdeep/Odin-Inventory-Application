import { body, query, matchedData, validationResult } from "express-validator";
import * as catQueries from "../db/catQueries.js";
import { selectAllCategories } from "../db/categoryQueries.js";
import { format } from "date-fns";
const validateCatId = [query("catid").notEmpty().isNumeric()];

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

export const getCatForm = async (req, res) => {
  const allCategories = await selectAllCategories();
  const allFCats = await catQueries.selectAllFemaleCats();
  res.render("catForm", {
    allFCats: allFCats,
    allCategories: allCategories,
  });
};

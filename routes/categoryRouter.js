import { Router } from "express";
import * as categoryController from "../controller/categoryController.js";
import { isMember, patternOwnedByUser } from "../controller/authMiddleware.js";
const categoryRouter = new Router();

categoryRouter.get("/", categoryController.getAllCategories);

categoryRouter
  .route("/create")
  .get(isMember, categoryController.getCreateCategoryForm)
  .post(isMember, categoryController.createCategory);

categoryRouter
  .route("/:catpatternid")
  .get(categoryController.getAllCatsInCategory)
  .delete(isMember, patternOwnedByUser, categoryController.deleteCategory);

categoryRouter
  .route("/:catpatternid/edit")
  .get(isMember, patternOwnedByUser, categoryController.getEditCategoryForm)
  .post(isMember, patternOwnedByUser, categoryController.updateACategory);

export default categoryRouter;

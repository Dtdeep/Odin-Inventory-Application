import { Router } from "express";
import * as categoryController from "../controller/categoryController.js";
import { isMember, ownedByUser } from "../controller/authMiddleware.js";
const categoryRouter = new Router();

categoryRouter.get("/", categoryController.getAllCategories);

categoryRouter
  .route("/create")
  .get(isMember, categoryController.getCreateCategoryForm)
  .post(isMember, categoryController.createCategory);

categoryRouter
  .route("/:catpatternid")
  .get(categoryController.getAllCatsInCategory)
  .delete(isMember, ownedByUser, categoryController.deleteCategory);

categoryRouter
  .route("/:catpatternid/edit")
  .get(isMember, categoryController.getEditCategoryForm)
  .post(isMember, ownedByUser, categoryController.updateACategory);

export default categoryRouter;

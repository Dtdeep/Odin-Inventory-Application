import { Router } from "express";
import * as categoryController from "../controller/categoryController.js";

const categoryRouter = new Router();

categoryRouter.get("/", categoryController.getAllCategories);

categoryRouter
  .route("/create")
  .get(categoryController.getCreateCategoryForm)
  .post(categoryController.createCategory);

categoryRouter
  .route("/:catpatternid")
  .get(categoryController.getAllCatsInCategory)
  .delete(categoryController.deleteCategory);

categoryRouter
  .route("/:catpatternid/edit")
  .get(categoryController.getEditCategoryForm)
  .post(categoryController.updateACategory);

export default categoryRouter;

import { Router } from "express";
import * as catController from "../controller/catController.js";

const catRouter = new Router();

catRouter.get("/", catController.getAllDetailsCat);

catRouter
  .route("/create")
  .get(catController.getCatForm)
  .post(catController.postCatForm);

export default catRouter;

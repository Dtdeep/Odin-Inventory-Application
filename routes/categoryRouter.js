import { Router } from "express";
import * as categoryController from "../controller/categoryController.js";

const categoryRouter = new Router();

categoryRouter.get("/", categoryController.getAllCategories);
export default categoryRouter;

import { Router } from "express";
import * as catController from "../controller/catController.js";
import { isMember, catOwnedByUser } from "../controller/authMiddleware.js";
const catRouter = new Router();

catRouter.get("/", catController.getAllDetailsCat);
catRouter.use(isMember);
catRouter
  .route("/create")
  .get(catController.getCatForm)
  .post(catController.postCatForm);

catRouter
  .route("/:catid/update")
  .get(catOwnedByUser, catController.getEditCatForm)
  .post(catOwnedByUser, catController.postEditCat);

catRouter.post("/:catid/delete", catOwnedByUser, catController.deleteCat);

export default catRouter;

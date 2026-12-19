import { Router } from "express";
import { getSignUpForm } from "../controller/indexController.js";

const indexRouter = Router();

indexRouter.route("/sign-up").get(getSignUpForm);

export default indexRouter;

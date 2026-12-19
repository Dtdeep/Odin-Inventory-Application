import { Router } from "express";
import { getSignUpForm, postSignUp } from "../controller/indexController.js";

const indexRouter = Router();

indexRouter.route("/sign-up").get(getSignUpForm).post(postSignUp);

export default indexRouter;

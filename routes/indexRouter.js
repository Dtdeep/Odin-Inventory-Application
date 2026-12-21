import { Router } from "express";
import {
  getSignUpForm,
  postSignUp,
  getLoginForm,
} from "../controller/indexController.js";
import passport from "passport";

const indexRouter = Router();

indexRouter.route("/sign-up").get(getSignUpForm).post(postSignUp);
indexRouter
  .route("/login")
  .get(getLoginForm)
  .post(
    passport.authenticate("local", {
      failureRedirect: "/login-failure",
      successRedirect: "/category",
    }),
  );

export default indexRouter;

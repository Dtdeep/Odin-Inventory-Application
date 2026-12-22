import { Router } from "express";
import {
  getSignUpForm,
  postSignUp,
  getLoginForm,
  getMembershipForm,
  postMembershipForm,
  logoutUser,
  getAdminForm,
  postAdminForm,
  getLoginFailure,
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

indexRouter
  .route("/become-member")
  .get(getMembershipForm)
  .post(postMembershipForm);

indexRouter.route("/become-admin").get(getAdminForm).post(postAdminForm);

indexRouter.get("/logout", logoutUser);

indexRouter.get("/login-failure", getLoginFailure);
export default indexRouter;

import { matchedData, validationResult, body } from "express-validator";
import * as userQuery from "../db/userQueries.js";
import bcrypt from "bcryptjs";
const signUpValidation = [
  body("firstName").trim().notEmpty().withMessage("First Name is required"),
  body("lastName").trim().notEmpty().withMessage("Last Name is required"),
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is Required")
    .normalizeEmail()
    .isEmail()
    .withMessage("Email should be a proper Email")
    .custom(async (value) => {
      const user = await userQuery.findUserByEmail(value);
      if (user) {
        throw new Error("E-mail already in use");
      }
    }),
  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 7 })
    .withMessage("Password must be at least 7 characters")
    .matches(/[A-Z]/)
    .withMessage("Password must have at least 1 capital letter")
    .matches(/[^A-Za-z0-9]/)
    .withMessage("Password must have at least 1 symbol"),
  body("confirmPassword")
    .custom((value, { req }) => {
      return value === req.body.password;
    })
    .withMessage("Passwords do not match"),
];

const renderSignUpForm = (res, errors = [], previousValues = {}) => {
  res.render("sign-up", { errors, previousValues });
};

export const getSignUpForm = (req, res, next) => {
  renderSignUpForm(res);
};

export const postSignUp = [
  signUpValidation,
  async (req, res, next) => {
    const results = validationResult(req);
    console.log(results);
    if (!results.isEmpty()) {
      const previousValues = {
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        email: req.body.email,
      };
      renderSignUpForm(res, results.array(), previousValues);
      return;
    }
    const { firstName, lastName, email, password } = matchedData(req);
    const phashword = await bcrypt.hash(password, 10);
    await userQuery.insertNewUser(firstName, lastName, email, phashword);
    console.log("Successful Sign up", firstName, lastName, email, phashword);
    res.redirect("/login");
  },
];

export const getLoginForm = async (req, res) => {
  res.render("login");
};

export const getMembershipForm = async (req, res) => {
  res.render("bmember");
};

export const postMembershipForm = async (req, res) => {
  const userId = req.user.user_id;
  if (
    process.env.MEMBER_PASSWORD === req.body.memberPassword &&
    req.user.membership_status === "viewer"
  ) {
    await userQuery.updateToMember(userId);
    res.render("messagePage", {
      message:
        "Successfully updated your membership status from 'viewer' to 'member'",
    });
    return;
  }
  res.render("messagePage", {
    message: "Wrong Member Password or you are already a member or an Admin",
  });
};

export const logoutUser = async (req, res) => {
  req.logout((error) => {
    if (error) return next(error);
    res.redirect("/login");
  });
};

export const getAdminForm = async (req, res) => {
  res.render("badmin");
};

export const postAdminForm = async (req, res) => {
  const userId = req.user.user_id;
  if (
    process.env.ADMIN_PASSWORD === req.body.adminPassword &&
    req.user.membership_status == "member"
  ) {
    await userQuery.updateToAdmin(userId);
    res.render("messagePage", {
      message:
        "Successfully updated your membership status from 'member' to 'admin'",
    });
    return;
  }
  res.render("messagePage", {
    message:
      "Wrong Admin Password or you are already an admin or you are only a viewer (become a member first)",
  });
};

export const getLoginFailure = (req, res) => {
  res.render("login-failure");
};

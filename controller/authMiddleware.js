import * as categoryQuery from "../db/categoryQueries.js";
import * as catQuery from "../db/catQueries.js";
export const isAuth = async (req, res, next) => {
  if (req.isAuthenticated()) {
    next();
  } else {
    res.render("unauthorized", {
      error: "You are not authorized to view this route, you need to login",
    });
  }
};

export const isMember = async (req, res, next) => {
  const isMember = req.user.membership_status === "member";
  const isAdmin = req.user.membership_status === "admin";
  if (isMember || isAdmin) {
    next();
  } else {
    console.log("not allowed bro");
    res.status(403).render("errorPage", {
      error: "You are not authorized to access the route or do the action!",
    });
  }
};

export const patternOwnedByUser = async (req, res, next) => {
  const catPatternIdParams = req.params.catpatternid;
  const isAdmin = req.user.membership_status === "admin";

  console.log("checking", catPatternIdParams);
  try {
    const category = await categoryQuery.selectCategory(catPatternIdParams);
    if (category.created_by === req.user.user_id || isAdmin) {
      next();
      return;
    }
    res.status(403).render("errorPage", {
      error: "Unauthorized! You can only Edit or Delete categories you created",
    });
  } catch (e) {
    next(e);
  }
};

export const catOwnedByUser = async (req, res, next) => {
  const catIdParams = req.params.catid;
  const isAdmin = req.user.membership_status === "admin";

  console.log(catIdParams, "checking this cat");
  try {
    const cat = await catQuery.selectSpecificCat(catIdParams);
    if (cat.created_by === req.user.user_id || isAdmin) {
      next();
      return;
    }

    res.status(403).render("errorPage", {
      error: "Unauthorized! You can only Edit or Delete cats you created",
    });
  } catch (error) {
    next(error);
  }
};

import path from "node:path";
import express from "express";
import categoryRouter from "./routes/categoryRouter.js";
import catRouter from "./routes/catRouter.js";
import indexRouter from "./routes/indexRouter.js";
import session from "express-session";
import passport from "passport";
import connectPgSimple from "connect-pg-simple";
import pool from "./db/pool.js";
import { isAuth } from "./controller/authMiddleware.js";

const app = express();
const PgSession = connectPgSimple(session);
const sessionStore = new PgSession({
  pool: pool,
  tableName: "user_sessions",
  createTableIfMissing: true,
});
const assetsPath = path.join(import.meta.dirname, "public");
app.use(
  session({
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    store: sessionStore,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24 * 30,
    },
  }),
);

app.use(express.static(assetsPath));
app.set("views", path.join(import.meta.dirname, "views"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

app.use(passport.initialize());
app.use(passport.session());

import "./config/passport.js";

app.get("/", (req, res) => {
  res.redirect("/category");
});
app.use("/", indexRouter);
app.use("/category", isAuth, categoryRouter);
app.use("/cat", isAuth, catRouter);

app.use((error, req, res, next) => {
  if (error) {
    console.log(error);
    res.status(500).render("errorPage", { error: error });
  }
});

app.listen(process.env.PORT, (error) => {
  if (error) {
    console.log(error);
  }

  console.log("Your Express app is well and running");
});

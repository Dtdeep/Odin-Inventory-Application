import path from "node:path";
import express from "express";
import categoryRouter from "./routes/categoryRouter.js";
import catRouter from "./routes/catRouter.js";
import indexRouter from "./routes/indexRouter.js";

const app = express();

const assetsPath = path.join(import.meta.dirname, "public");
app.use(express.static(assetsPath));
app.set("views", path.join(import.meta.dirname, "views"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.get("/", (req, res) => {
  res.redirect("/category");
});
app.use("/", indexRouter);
app.use("/category", categoryRouter);
app.use("/cat", catRouter);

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

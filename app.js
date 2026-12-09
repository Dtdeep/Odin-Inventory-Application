import path from "node:path";
import express from "express";

const app = express();

const assetsPath = path.join(import.meta.dirname, "public");
app.use(express.static(assetsPath));
app.set("views", path.join(import.meta.dirname, "views"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("<h1>Hello Mikay</h1>");
});
app.listen(6767, (error) => {
  if (error) {
    console.log(error);
  }

  console.log("Your Express app is well and running");
});

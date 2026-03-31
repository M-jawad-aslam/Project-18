const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));

const brand = "NovaHire";

app.get("/", (req, res) => {
  res.render("index", { brand, stats: "12K+" });
});

app.get("/products", (req, res) => {
  res.render("products", { brand });
});

app.get("/solutions", (req, res) => {
  res.render("solutions", { brand });
});

app.get("/pricing", (req, res) => {
  res.render("pricing", { brand });
});

app.get("/blog", (req, res) => {
  res.render("blog", { brand });
});

app.get("/login", (req, res) => {
  res.render("login", { brand });
});

app.get("/signup", (req, res) => {
  res.render("signup", { brand });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
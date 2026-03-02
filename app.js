const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const path = require("path");

const categoryRouter = require("./routes/category");
const productRouter = require("./routes/product");

const app = express();

// parse body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// session
app.use(
  session({
    secret: "lab05_secret",
    resave: false,
    saveUninitialized: true
  })
);

// view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// mongo
mongoose
  .connect("mongodb://127.0.0.1:27017/laptrinhweblab04")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// routes
app.use("/categories", categoryRouter);
app.use("/products", productRouter);

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});

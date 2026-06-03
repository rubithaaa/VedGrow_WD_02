require("dotenv").config();

const connectDB = require("./config/db");
connectDB();
console.log("SERVER STARTED");

const express = require("express");
const app = express();

const authRoutes = require("./routes/authRoutes");

app.use(express.json());

app.use("/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("API WORKING");
});

app.listen(5000, () => {
  console.log("SERVER RUNNING ON 5000");
});

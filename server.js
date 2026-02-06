
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./src/config/db");

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/v1/names", require("./src/routes/nameRoutes"));

app.get("/", (req, res) => {
  res.json({ status: "Hindu Baby Name API Running" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));

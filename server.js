const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
dotenv.config();

const app = express();

mongoose.connect(process.env.MONGODB_URI);

app.use(cors());
app.use(express.json());
app.use("/form", require("./routes/register"));

app.listen(process.env.PORT, () => {
  console.log("Server is running on port " + process.env.PORT);
});

require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

const DataSchema = new mongoose.Schema({
  name: String,
  message: String
});

const Data = mongoose.model("messages", DataSchema);

app.get("/api/data", async (req, res) => {
  const data = await Data.find();
  res.json(data);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

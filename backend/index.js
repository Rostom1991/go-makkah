const express = require("express");
const app = express();
require("dotenv").config();
const mongoose = require("mongoose");
const cors = require("cors");
const contactRoute = require("./Routes/contactRoute");

const mongo = process.env.MONGO;
const port = process.env.PORT;

//middleware
app.use(express.json());
app.use(cors());
app.use("/", contactRoute);

mongoose
  .connect(mongo)
  .then(() => {
    console.log("Connected to database");
  })
  .catch((error) => console.log(error));

app.listen(port, () => console.log(`server running on port ${port}`));

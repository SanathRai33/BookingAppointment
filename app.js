require("dotenv").config();

const express = require("express");
const path = require("path");
const cors = require("cors");
const sequelize = require("./utils/db-connection");
const userRoutes = require("./routes/userRoutes");

require("./models/user");

const app = express();


app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(express.static("public"));


app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

app.use("/users", userRoutes);


sequelize.sync({ force: false })
  .then(() => {

    console.log("User table created");

    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {

      console.log(`Server running on port ${PORT}`);

    });

  })
  .catch((err) => {

    console.log(err);

  });
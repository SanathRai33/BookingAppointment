require("dotenv").config();

const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: "mysql"
  }
);

(async () => {

  try {

    await sequelize.authenticate();

    console.log("MySQL Connected Successfully");

  } catch (error) {

    console.log("Database connection failed");
    console.log(error);

  }

})();

module.exports = sequelize;
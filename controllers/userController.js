const User = require("../models/user");


const createUser = async (req, res) => {

  try {

    const { name, email, phone } = req.body;

    const user = await User.create({
      name,
      email,
      phone
    });

    console.log("User Added");

    res.status(201).json(user);

  } catch (error) {

    console.log(error);

    res.status(500).send("Error creating user");
  }
};


const getUsers = async (req, res) => {

  try {

    const users = await User.findAll();

    res.json(users);

  } catch (error) {

    console.log(error);

    res.status(500).send("Error fetching users");
  }
};


const deleteUser = async (req, res) => {

  try {

    const { id } = req.params;

    const user = await User.findByPk(id);

    if (!user) {
      return res.status(404).send("User not found");
    }

    await user.destroy();

    console.log("User Deleted");

    res.send("User deleted successfully");

  } catch (error) {

    console.log(error);

    res.status(500).send("Error deleting user");
  }
};


module.exports = {
  createUser,
  getUsers,
  deleteUser
};
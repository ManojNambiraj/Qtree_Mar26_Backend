const UserModel = require("../Model/userModel");

const controller = {
  async createUser(req, res) {
    try {
      const { name, age, mobile, email, password } = req.body;

      const createdUser = await UserModel.create({
        name,
        age,
        mobile,
        email,
        password,
      });

      res
        .status(201)
        .json({ message: "User created successfully", user: createdUser });
    } catch (error) {
      res
        .status(500)
        .json({ message: "Something went wrong", error: error.message });
    }
  },

  async getAllUsers(req, res) {
    try {
      const users = await UserModel.find();

      res.status(200).json({ data: users });
    } catch (error) {
      res
        .status(500)
        .json({ message: "Something went wrong", error: error.message });
    }
  },

  async getUserById(req, res) {
    try {
      const { id } = req.params;

      const user = await UserModel.findOne({ _id: id });

      if (!user) {
        res.status(404).json({ status: false, message: "User not found" });
      } else {
        res.status(200).json({ status: true, data: user });
      }
    } catch (error) {
      res
        .status(500)
        .json({ message: "Something went wrong", error: error.message });
    }
  },

  async updateUser(req, res) {
    try {
      const { id } = req.params;

      const user = await UserModel.findOne({ _id: id });

      if (!user) {
        res.status(404).json({ status: false, message: "User not found" });
      } else {
        const { name, age, mobile, email, password } = req.body;

        const updatedUser = await UserModel.updateOne(
          { _id: id },
          { name, age, mobile, email, password },
        );

        res.status(200).json({
          status: true,
          message: "User updated successfully",
          updatedUser,
        });
      }
    } catch (error) {
      res
        .status(500)
        .json({ message: "Something went wrong", error: error.message });
    }
  },

  async deleteUser(req, res) {
    try {
        const { id } = req.params;

        const user = await UserModel.findOne({ _id: id });

        if (!user) {
          res.status(404).json({ status: false, message: "User not found" });
        } else {
            const deletedUser = await usermodel.deleteOne({_id: id});

            res.status(200).json({
                status: true,
                message: "User deleted successfully",
                deletedUser,
            });
        }
          
    } catch (error) {
      res
        .status(500)
        .json({ message: "Something went wrong", error: error.message });
    }
  },
};

module.exports = controller;

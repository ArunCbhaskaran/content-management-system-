const userm = require("../model/userm");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

exports.registeruser = async (req, res) => {
  try {
    // const users= req.user||req.user.role;
    // console.log(users);

    if (req.user.role !== "Admin") {
      return res.status(400).json({ message: " Invalid role" });
    }

    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "feild must be filled" });
    }
    // if (!["Admin"].includes(role)) {
    //   return res.status(400).json({ message: "Invalid role" });
    // }
    const data = await userm.findOne({ email });
    if (data) {
      return res.status(400).json({ message: "user already exist" });
    }
    const hashed = await bcrypt.hash(password, 10);
    const user = await userm.create({
      name,
      email,
      password: hashed,
      role: "Editor",
    });
    user.password = undefined;
    return res.status(200).json({ message: "new user registered", user });
  } catch (error) {
    res.status(500).json({ message: "register error", error: error.message });
  }
};
exports.getalluser = async (req, res) => {
  try {
    const user = req.user.role;
    console.log(user);
    if (user !== "Admin") {
      return res.status(400).json({ message: "your not autherize" });
    }
    // const id=req.params.id;
    const allu = await userm.find();
    res.status(200).json({ message: "all the user", allu });
  } catch (error) {
    res.status(500).json({ message: "server error" });
  }
};
// exports.userbyid = async (req, res) => {
//   try {
//     const id = req.params.id;
//     const data = await userm.findById({ _id: id });
//     res.status(201).json({ message: "successfully finded", data });
//   } catch (error) {
//     res.status(500).json({ message: "server error", error });
//   }
// };
// exports.edituserbyid = async (req, res) => {
//   try {
//     const id = req.params.id;
//     const { name, email, password } = req.body;
//      const hashed = await bcrypt.hash(password, 10);
//     const user = await userm.updateOne(
//       { _id: id },
//       { $set: { name, email, password:hashed } }
//     );
//     res.status(200).json({ message: "successfully changed", user });
//   } catch (error) {
//     res.status(500).json({ message: "server error", error });
//   }
// };

exports.deleteuserbyid = async (req, res) => {
  try {
    const user = req.user.role;
    if (user != "Admin") {
      return res.status(400).json({ message: "your not autherize" });
    }
    const id = req.params.id;
    const data = await userm.deleteOne({ _id: id });
    res.status(200).json({ message: "user deleted", data });
  } catch (error) {
    res.status(500).json({ message: "server error", error });
  }
};

const userm = require("../model/userm");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const dotenv = require("dotenv");
dotenv.config();
exports.register = async (req, res) => {
  try {
    const { name, email, password} = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "feild must be filled" });
    }
    // if (!["Admin", "Editor", "Guest"].includes(role)) {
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
      role: "User",
    });
    // user.password = undefined;
    return res.status(200).json({ message: "new user registered", user });
  } catch (error) {
    res.status(500).json({ message: "register error", error: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password, role } = req.body;
    const data = await userm.findOne({ email });
    if (!data) {
      return res.status(404).json({ message: "user not found" });
    }
    const pmatch = await bcrypt.compare(password, data.password);
    if (!pmatch) {
      return res.status(400).json({ message: "invalid password" });
    }
    if (!process.env.JWT_KEY) {
      return res.status(500).json({ message: "JWT_KEY missing in .env" });
    }
    const token = jwt.sign(
      { id: data._id, role: data.role },
      process.env.JWT_KEY,
      { expiresIn: "1d" }
    );
    data.password = undefined;
    return res
      .status(200)
      .json({ message: "login sucesfull", token, user: data });
  } catch (error) {
    console.log(error);

    res.status(500).json({ message: "server error" });
  }
};

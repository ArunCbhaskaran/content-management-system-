const express = require("express");
const {
  registeruser,
  deleteuserbyid,
  getalluser,
} = require("../controller/Admin");
const { token } = require("../middleware/authmw");
const router = express.Router();
router.post("/register", token, registeruser);
router.get("/users", token, getalluser);
router.delete("/deleteu/:id", deleteuserbyid);
module.exports = router;

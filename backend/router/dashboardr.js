const express=require("express");
const router=express.Router();
const { summery } = require("../controller/dashoard");
const { token } = require("../middleware/authmw");

router.get("/summary", token, summery);

module.exports=router;

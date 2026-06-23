const expresss=require("express");
const { getallpost, getsinglepost, createpost, getmypost, editpost, deletepost } = require("../controller/postc");
const router=expresss.Router();
const {token}=require("../middleware/authmw")


router.get("/getallpost",token,getallpost);
router.get("/singlepost/:id",token,getsinglepost);
router.post("/createpost",token,createpost)
router.put("/edit/:id",token,editpost)
router.get("/mypost",token,getmypost)
router.delete("/delete/:id",token,deletepost)

module.exports=router;
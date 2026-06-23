const express = require("express");
const mongoose = require("mongoose");
const app = express();
const urouter = require("./router/userr");
const arouter = require("./router/adminr")
const prouter = require("./router/postr");
app.use(express.json());
app.use("/user", urouter);
app.use("/admin",arouter);
app.use("/post",prouter);
mongoose.connect("mongodb://127.0.0.1:27017/project1")
.then(() => {
  console.log("mondb running succesfully");
  // console.log("connected to:",mongoose.connection.db.databaseName)  
})
.catch((err)=>{
 console.error("meror",err);
});




1
app.listen(4000, () => {
  console.log("server is running on 4000")
});
 
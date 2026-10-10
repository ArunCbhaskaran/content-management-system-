const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
const urouter = require("./router/userr");
const arouter = require("./router/adminr")
const prouter = require("./router/postr");
const drouter = require("./router/dashboardr");
app.use(cors());
app.use(express.json());
app.use("/user", urouter);
app.use("/admin",arouter);
app.use("/post",prouter);
app.use("/dashboard",drouter);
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
 
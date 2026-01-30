const mongoose = require("mongoose");
const uschema =new mongoose.Schema({
  name: {
    type: String,
    required: [true, "user full name"],
    trim:true
  },
  email: {
    type: String,
    required: [true, "entr your email"],
    unique: [true, "email must be unique"],
    match: [/^\S+@\S+\.\S+$/, "Please provide a valid email"],
    trim:true,
    lowercase:true
  },
  password:{
    type:String,
    required:[true,"password required"],
    minlength:[8,"it must have eight letter"],

    // select:false,
    trim:true
  },
  role:{
    type:String,
    enum:["Admin","Editor","User"],
    default:"User",
  }, 
  // createdAt:{
  //   type:Date,
  //   default:date.now
  // }
},{timestamps:true});
module.exports=mongoose.model("user",uschema)
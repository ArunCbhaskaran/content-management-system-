const jwt = require("jsonwebtoken");
const user = require("../model/userm");

exports.token = async (req, res, next) => {
  try {
    const authHeader = req.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "token not provided" });
    }
    const token= authHeader.split(" ")[1];
    if (!process.env.JWT_KEY) {
        return res.status(500).json({message:"jwt key is missing"});
      }
    const decode=jwt.verify(token,process.env.JWT_KEY)
    // const uuser=await user.findById(decode.id).select("password")
    // if (!uuser) {
    //     return res.status(404).json({message:"user not found"})
    // }
    req.user=decode;
    console.log(req.user);
    
    next()
  } catch (error) {

    res.status(500).json({ error:error.message });
  }
};





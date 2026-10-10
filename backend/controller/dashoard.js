const post=require("../model/postm");
const user=require("../model/userm");

exports.summery=async(req,res)=>{
    try {
        const totalcountofuder=await user.countDocuments();
        const publishedpost=await post.aggregate([
            {
                $group:{
                    _id:"$status",
                    count:{$sum:1}

                }
            }
        ])
        
        res.status(200).json({ users: totalcountofuder, posts: publishedpost })
    } catch (error) {
        return res.status(400).json({message:"error in summery",error})
    }
}
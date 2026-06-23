const postm = require("../model/postm");
const userm = require("../model/userm");

exports.getallpost = async (req, res) => {
  try {
    console.log(req.user);

    const alldata = await postm.find({ status: "Published" });
    res.status(200).json({ message: "all posts", alldata });
  } catch (error) {
    res.status(404).json({ message: "post not found", error });
  }
};

exports.getsinglepost = async (req, res) => {
  try {
    const id = req.params.id;
    const data = await postm.findById( id );
    res.status(200).json({ message: "post", data });
  } catch (error) {
    res.status(404).json({ message: "post not found", error });
  }
};

exports.createpost = async (req, res) => {
  try {
    const uid = await userm.findById(req.user.id);
    console.log(uid);

    if (uid.role !== "Editor" && uid.role !== "Admin") {
      return res.status(401).json({ message: "not permitted" });
    }

    const { title, content, status } = req.body;
    if (!title || !content || !status) {
      return res
        .status(400)
        .json({ message: "title and content are required" });
    }
    const post = await postm.create({
      title,
      content,
      author: req.user.id,
      status: status,
    });
    res.status(201).json({ message: "post created succesfully", post });
  } catch (error) {
    console.log(error);

    res.status(500).json({ message: "creating post error", error });
  }
};

exports.getmypost = async (req, res) => {
  try {
    const mypost = req.params._id;
    if (!mypost) {
      return res.status(401).json({ message: "authentication failed" });
    }
    const user = req.user;

    if (user.role !== "Editor" && user.role !== "Admin") {
      return res.status(401).json({ message: "ur not aothorized" });
    }

    const data = await postm.find({ author: mypost });
    res.status(200).json({ message: "archived", data });
  } catch (error) {
    res.status(500).json({ message: "mypost data  is unavailable", error });
  }
};
exports.editpost = async (req, res) => {
  try {
    const user = req.user;

    if (user.role !== "Editor" && user.role !== "Admin") {
      return res.status(401).json({ message: "ur not aothorized" });
    }
    const data = req.body;
    const edited = await postm.findByIdAndUpdate(req.params.id, data, {
      new: true,
    });

    res.status(200).json({ message: "data succesfully changed", edited });
  } catch (error) {
    res.status(500).json({ message: "data not saved", error: error.message });
  }
};

exports.deletepost = async (req, res) => {
  try {
    const id = req.params.id;
    const user = req.user;
    if (user.role !== "Admin") {
      res.status(500).json({ message: "you dont have the right" });
    }
    const data = await postm.deleteOne({ id: id });
    res.status(200).json({ message: "post deleted", data });
  } catch (error) {
    res.status(500).json({ message: "data not saved", error: error.message });
  }
};

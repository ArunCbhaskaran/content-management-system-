const mongoose = require("mongoose");
const pschema = mongoose.Schema({
  title: {
    type: String,
    required: [true,"post titile required"],
    minlength:2,
    maxlength:100,
    trim:true
  },
  content: {
    type: String,
    required: true,

  },
  author: {
    type:mongoose.Schema.Types.ObjectId,
    ref:"user",
    required: true,
  },
  status: {
    type: String,
    enum:['Draft', 'Published', 'Archived'],
    default:"Draft"
  },
  publishedAt: {
    type: Date,
    default: null,
  },
});
module.exports = mongoose.model("post", pschema);

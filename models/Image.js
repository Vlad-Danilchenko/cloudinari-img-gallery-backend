const mongoose = require("mongoose");

const imageSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    public_id: String,
    url: String,
  },
  { timestamps: true },
);

module.exports = mongoose.model("Image", imageSchema);

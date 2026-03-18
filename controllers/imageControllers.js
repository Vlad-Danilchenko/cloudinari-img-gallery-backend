const Image = require("../models/Image");
const { uploadImage, deleteImage } = require("../services/cloudinaryService");

// POST /api/images
exports.uploadImage = async (req, res, next) => {
  try {
    const { title, description } = req.body;

    // Upload в Cloudinary
    const result = await uploadImage(req.file.path);

    const image = await Image.create({
      title,
      description,
      public_id: result.public_id,
      url: result.secure_url,
    });

    res.status(201).json(image);
  } catch (error) {
    next(error);
  }
};

// GET all
exports.getImages = async (req, res, next) => {
  try {
    const images = await Image.find().sort({ createdAt: -1 });
    res.json(images);
  } catch (error) {
    next(error);
  }
};

// GET one
exports.getImage = async (req, res, next) => {
  try {
    const image = await Image.findById(req.params.id);
    res.json(image);
  } catch (error) {
    next(error);
  }
};

// DELETE
exports.deleteImage = async (req, res, next) => {
  try {
    const image = await Image.findById(req.params.id);

    await deleteImage(image.public_id);
    await image.deleteOne();

    res.json({ message: "Deleted" });
  } catch (error) {
    next(error);
  }
};

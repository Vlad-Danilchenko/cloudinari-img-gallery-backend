const express = require("express");
const multer = require("multer");
const router = express.Router();
const imageController = require("../controllers/imageControllers");

// Multer config
const upload = multer({ dest: "uploads/" });

router.post("/", upload.single("image"), imageController.uploadImage);
router.get("/", imageController.getImages);
router.get("/:id", imageController.getImage);
router.delete("/:id", imageController.deleteImage);

module.exports = router;

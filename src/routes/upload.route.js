const express = require("express");
const router = express.Router();
const uploadController = require("../controllers/upload.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const upload = require("../middlewares/multer.middleware");

router.post("/pdf", authMiddleware.isLoggedIn, upload.single("file"), uploadController.pdfUpload);
router.post("/image", authMiddleware.isLoggedIn, upload.single("image"), uploadController.uploadImage);

module.exports = router;
const multer = require("multer");

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {

  // Allow images
  if (file.mimetype.startsWith("image/")) {
    return cb(null, true);
  }

  // Allow PDFs
  if (file.mimetype === "application/pdf") {
    return cb(null, true);
  }

  cb(new Error("Only images and PDFs are allowed"), false);
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB
  },
});

module.exports = upload;
const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/auth.middleware");
const aiController = require("../controllers/ai.controller");

router.post("/generate-notes", authMiddleware.isLoggedIn, aiController.generateNotes);

module.exports = router;
const express = require("express");
const authController = require("../controllers/auth.controller");
const aiController = require("../controllers/ai.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const router = express.Router();

router.post("/register", authController.RegisterController);
router.post("/login", authController.LoginController);
router.post("/removeAvatar", authMiddleware.isLoggedIn, authController.removingAvatar);
router.get("/me", authMiddleware.isLoggedIn, authController.userController);

module.exports = router;
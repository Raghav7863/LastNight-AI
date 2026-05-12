const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");

async function isLoggedIn(req, res, next) {

    try {

        const token =
            req.cookies?.token ||
            req.headers.authorization?.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                error: "Please Login First"
            });
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        if (!decoded) {
            return res.status(401).json({
                error: "Invalid Token"
            });
        }

        const user = await userModel.findById(
            decoded.userId
        );

        if (!user) {
            return res.status(401).json({
                error: "User not found"
            });
        }

        // IMPORTANT
        req.user = user;

        next();

    } catch (error) {

        console.log(error);

        return res.status(401).json({
            error: "Unauthorized"
        });
    }
}

module.exports = {
    isLoggedIn
};
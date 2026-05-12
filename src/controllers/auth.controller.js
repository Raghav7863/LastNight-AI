const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

async function RegisterController(req, res) {
    const { name, email, password } = req.body;

    const userAlreadyExists = await userModel.findOne({ email });

    if (!name || !email || !password) {
        return res.status(400).json({
            error: "Plesae Provide Email Password and Name"
        })
    }

    if (userAlreadyExists) {
        return res.status(400).json({
            message: "User Already Exists"
        })
    }

    const hashedPassowrd = await bcrypt.hash(password, 10);

    const createdUser = await userModel.create({
        name,
        email,
        password: hashedPassowrd
    })

    const token = jwt.sign({ userId: createdUser._id }, process.env.JWT_SECRET);

    res.cookie("token", token, {
        httpOnly: true,
        secure: true,
        sameSite: "none"
    });

    return res.status(201).json({
        message: "User Regsitered Successfully",
        token
    })
}

async function LoginController(req, res) {
    const { email, password } = req.body;

    const userAlreadyExists = await userModel.findOne({ email });

    if (!email || !password) {
        return res.status(400).json({
            error: "Please Provide Email and Password"
        })
    }

    if (!userAlreadyExists) {
        return res.status(400).json({
            message: "No User Exists With This Email Address"
        })
    }

    const isPasswordCorrect = await bcrypt.compare(password, userAlreadyExists.password);

    if (!isPasswordCorrect) {
        return res.status(400).json({
            error: "Incorrect Email or Password"
        })
    }

    const token = jwt.sign({ userId: userAlreadyExists._id }, process.env.JWT_SECRET);

    res.cookie("token", token, {
        httpOnly: true,
        secure: true,
        sameSite: "none"
    });

    return res.status(200).json({
        message: "User LoggedIn Successfully",
        token
    })
}

async function userController(req, res) {
    const email = req.user.email;

    const user = await userModel.findOne({ email });

    return res.status(200).json({
        user
    })
}

async function removingAvatar(req, res) {
    const email = req.user.email;

    const user = await userModel.findOne({ email });

    user.avatar = "";

    await user.save();

    return res.status(200).json({
        message: "Successfully Removed Avatar"
    })
}



module.exports = {
    RegisterController,
    LoginController,
    userController,
    removingAvatar
}
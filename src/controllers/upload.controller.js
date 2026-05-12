const imagekit = require("../services/storage.service");
const userModel = require("../models/user.model");

async function pdfUpload(req, res) {
    try {
        const file = req.file;

        if (!file) {
            return res.status(400).json({
                success: false,
                message: "No file uploaded",
            });
        }

        const uploadedFile = await imagekit.files.upload({
            file: file.buffer.toString("base64"),
            fileName: `${Date.now()}-${file.originalname}`,
            folder: "/lastnight-ai",
        });

        const email = req.user.email;

        const user = await userModel.findOne({email});

        await user.pdfs.push(uploadedFile.url);

        await user.save();

        return res.status(200).json({
            success: true,
            data: uploadedFile,
        });
    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Upload failed",
        });
    }
}

async function uploadImage(req, res) {
    try {
        const image = req.file;

        if (!image) {
            return res.status(400).json({
                success: false,
                message: "No file uploaded",
            });
        }

        const uploadedFile = await imagekit.files.upload({
            file: image.buffer.toString("base64"),
            fileName: `${Date.now()}-${image.originalname}`,
            folder: "/lastnight-ai",
        });

        let email = req.user.email;

        const user = await userModel.findOne({email});

        user.avatar = uploadedFile.url

        await user.save();

        return res.status(200).json({
            success: true,
            data: uploadedFile,
        });
    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Upload failed",
        });
    }
}

module.exports = {
    pdfUpload,
    uploadImage
}
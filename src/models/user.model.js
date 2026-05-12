const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    avatar: {
        type: String
    },
    subscriptionPlan: {
        type: String,
        default: "FREE"
    },
    pdfs: {
        type: Array,
        default: []
    },
    creditsRemaining: {
        type: Number,
        default: 1000
    }
})

const userModel = mongoose.model("user", userSchema);

module.exports = userModel;
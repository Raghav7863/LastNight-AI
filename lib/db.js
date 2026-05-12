const mongoose = require("mongoose");

async function connectToDb() {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        .then(() => { 
            console.log("Connected To DataBase");
         })
    } catch (error) {
        throw new Error("Error Connecting to DataBase");
    }
}

module.exports = connectToDb;
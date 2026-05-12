require("dotenv").config();
const app = require("./src/app");
const PORT = process.env.PORT;
const connectToDb = require("./lib/db");

connectToDb();

app.listen(PORT, () => { 
    console.log("Server is Running on PORT ", PORT);
})
const express = require("express");
const cookieParser = require("cookie-parser");
const authRouter = require("./routes/auth.route");
const aiRouter = require("./routes/ai.route");
const uploadRouter = require("./routes/upload.route");

const cors = require("cors");
const app = express();

app.use(express.json());
app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://last-night-ai-client.vercel.app"
    ],
    credentials: true,
    methods: ["POST", "GET"],
}));
app.use(cookieParser());

app.use("/api/auth", authRouter);
app.use("/api/ai", aiRouter);
app.use("/api/upload", uploadRouter);


module.exports = app;
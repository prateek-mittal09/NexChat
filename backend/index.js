import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/database.js";
import userRoute from "./routes/userRoute.js";
import messageRoute from "./routes/messageRoute.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import { app, server } from "./socket/socket.js";

dotenv.config();

const PORT = process.env.PORT || 8000;

// Required for secure cookies behind Render's proxy
app.set("trust proxy", 1);

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

app.use(
    cors({
        origin: [
            "http://localhost:3000",
            "https://eclectic-lebkuchen-95af95.netlify.app",
        ],
        credentials: true,
    })
);

// Routes
app.use("/api/v1/user", userRoute);
app.use("/api/v1/message", messageRoute);

// Health check
app.get("/", (req, res) => {
    res.send("NexChat Backend is running 🚀");
});

server.listen(PORT, () => {
    connectDB();
    console.log(`Server listening on port ${PORT}`);
});
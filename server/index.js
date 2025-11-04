import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";
import connectDB from "./database/db.js";
import { isAuthenticatedSocket } from "./middlewares/isAuthenticated.js";

// ✅ Routes
import { stripeWebhook } from "./controllers/coursePurchase.controller.js";
import userRoute from "./routes/user.route.js";
import courseRoute from "./routes/course.route.js";
import mediaRoute from "./routes/media.route.js";
import purchaseRoute from "./routes/purchaseCourse.route.js";
import courseProgressRoute from "./routes/courseProgress.route.js";
import TestRouter from "./routes/testimonial.routes.js";
import chatRouter from "./routes/chat.route.js";

dotenv.config();
connectDB();

const app = express();
const PORT = process.env.PORT || 8080;

// ✅ CORS setup
app.use(
    cors({
        origin: process.env.FRONTEND_URL,
        credentials: true,
    })
);

// ✅ Stripe webhook first
app.post(
    "/api/v1/purchase/webhook",
    express.raw({ type: "application/json" }),
    stripeWebhook
);

// ✅ Other middlewares
app.use(express.json());
app.use(cookieParser());

// ✅ Routes
app.use("/api/v1/media", mediaRoute);
app.use("/api/v1/user", userRoute);
app.use("/api/v1/course", courseRoute);
app.use("/api/v1/purchase", purchaseRoute);
app.use("/api/v1/progress", courseProgressRoute);
app.use("/api/v1/testimonial", TestRouter);
app.use("/api/v1/chat", chatRouter);

// ✅ Root route
app.get("/", (req, res) => res.send("Server running ✅"));

// ✅ HTTP Server + Socket.IO
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: process.env.FRONTEND_URL,

        credentials: true,
    },
});

// ✅ Socket Authentication
io.use(async (socket, next) => {
    try {
        await isAuthenticatedSocket(socket);
        next();
    } catch (err) {
        next(new Error("Authentication error"));
    }
});

// ✅ Socket Events
io.on("connection", (socket) => {
    console.log("✅ User connected:", socket.userId);

    // 🟢 Join course room
    socket.on("joinCourseRoom", (courseId) => {
        socket.join(courseId);
        console.log(`User ${socket.userId} joined room: ${courseId}`);
    });

    // 🟡 Send message
    socket.on("sendMessage", async ({ courseId, content }) => {
        try {
            if (!content?.trim()) return;

            const { Chat } = await import("./models/chat.model.js");
            const { Course } = await import("./models/course.model.js");

            const course = await Course.findById(courseId);
            if (!course) return;

            const isInstructor = course.creator.toString() === socket.userId;
            const isStudent = course.enrolledStudents.includes(socket.userId);
            if (!isInstructor && !isStudent) return;

            // 🗂️ Find or create chat
            let chat = await Chat.findOne({
                course: courseId,
                participants: { $all: [socket.userId, course.creator] },
            });

            if (!chat) {
                chat = await Chat.create({
                    course: courseId,
                    participants: [socket.userId, course.creator],
                    messages: [],
                });
            }

            // 📨 Push new message
            const newMessage = {
                sender: socket.userId,
                content,
                createdAt: new Date(),
            };

            chat.messages.push(newMessage);
            await chat.save();

            const populatedChat = await chat.populate("messages.sender", "name role photoUrl");
            const savedMsg = populatedChat.messages[populatedChat.messages.length - 1];

            // ✅ Emit only once to everyone in the course (including sender)
            io.to(courseId).emit("receiveMessage", {
                _id: savedMsg._id,
                content: savedMsg.content,
                sender: {
                    _id: savedMsg.sender._id,
                    name: savedMsg.sender.name,
                    role: savedMsg.sender.role,
                    photoUrl: savedMsg.sender.photoUrl,
                },
                createdAt: savedMsg.createdAt,
            });
        } catch (err) {
            console.error("Socket sendMessage error:", err);
        }
    });

    socket.on("disconnect", () => {
        console.log("❌ Disconnected:", socket.userId);
    });
});


// 🚀 Start Server
server.listen(PORT, () => console.log(`✅ Server running on ${PORT}`));

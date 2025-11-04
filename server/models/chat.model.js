import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
    sender: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    content: { type: String, required: true },
    read: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
});

const chatSchema = new mongoose.Schema(
    {
        course: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Course",
            required: true,
        },
        participants: [
            { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        ], // instructor + enrolled student(s)
        messages: [messageSchema],
    },
    { timestamps: true }
);

export const Chat = mongoose.model("Chat", chatSchema);

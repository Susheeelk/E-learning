import { Chat } from "../models/chat.model.js";
import { Course } from "../models/course.model.js";

// ✅ Send Message
export const sendMessage = async (req, res) => {
  try {
    const userId = req.id;
    const { courseId, content } = req.body;

    if (!content)
      return res.status(400).json({ message: "Message is required" });

    // ✅ Check course and permissions
    const course = await Course.findById(courseId).populate(
      "creator enrolledStudents",
      "name role photoUrl"
    );
    if (!course)
      return res.status(404).json({ message: "Course not found" });

    const isInstructor = course.creator._id.toString() === userId;
    const isEnrolled = course.enrolledStudents.some(
      (stu) => stu._id.toString() === userId
    );

    if (!isInstructor && !isEnrolled) {
      return res
        .status(403)
        .json({ message: "Only enrolled students or instructor can chat." });
    }

    // ✅ Find or create chat for this course
    let chat = await Chat.findOne({ course: courseId });

    if (!chat) {
      chat = await Chat.create({
        course: courseId,
        participants: [userId, course.creator._id],
        messages: [],
      });
    }

    // ✅ Ensure both are in participants
    if (!chat.participants.includes(userId)) {
      chat.participants.push(userId);
    }
    if (!chat.participants.includes(course.creator._id)) {
      chat.participants.push(course.creator._id);
    }

    // ✅ Add new message
    chat.messages.push({ sender: userId, content });
    await chat.save();

    // ✅ Populate for frontend
    const populatedChat = await Chat.findById(chat._id)
      .populate("participants", "name role photoUrl")
      .populate("messages.sender", "name role photoUrl");

    res.status(200).json({
      success: true,
      chat: populatedChat,
      messages: populatedChat.messages,
    });
  } catch (error) {
    console.error("Error sending message:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// ✅ Get Chat Messages
export const getChatMessages = async (req, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.id;

    const course = await Course.findById(courseId);
    if (!course)
      return res.status(404).json({ message: "Course not found" });

    const isInstructor = course.creator.toString() === userId;
    const isEnrolled = course.enrolledStudents.includes(userId);

    if (!isInstructor && !isEnrolled) {
      return res
        .status(403)
        .json({ message: "Access denied. You are not enrolled in this course." });
    }

    // ✅ Find chat for this course (shared chat for everyone)
    const chat = await Chat.findOne({ course: courseId })
      .populate("participants", "name role photoUrl")
      .populate("messages.sender", "name role photoUrl");

    if (!chat)
      return res.status(200).json({ success: true, messages: [] });

    // ✅ Sort oldest → newest
    const sortedMessages = chat.messages.sort(
      (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
    );

    res.status(200).json({
      success: true,
      chat,
      messages: sortedMessages,
    });
  } catch (error) {
    console.error("Error fetching messages:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

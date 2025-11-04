import express from "express";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import { getChatMessages, sendMessage } from "../controllers/chat.controller.js";



const router = express.Router();

router.post("/", isAuthenticated, sendMessage);
router.get("/:courseId", isAuthenticated, getChatMessages);

export default router;

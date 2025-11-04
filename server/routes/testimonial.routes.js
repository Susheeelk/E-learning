import express from "express";
import { createTestimonial, deleteTestimonial, getAllTestimonials, updateTestimonial } from "../controllers/testimonial.controller.js";
import isAuthenticated from "../middlewares/isAuthenticated.js";

const TestRouter = express.Router();

// User can submit testimonial
TestRouter.post("/", isAuthenticated, createTestimonial);

// Homepage: fetch all testimonials
TestRouter.get("/", getAllTestimonials);

// Admin: edit or delete
TestRouter.put("/:id", isAuthenticated, updateTestimonial);
TestRouter.delete("/:id", isAuthenticated, deleteTestimonial);

export default TestRouter;

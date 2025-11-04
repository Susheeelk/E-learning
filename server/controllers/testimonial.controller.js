import { Testimonial } from "../models/testimonial.model.js";



// ✅ Create testimonial (logged-in user)
export const createTestimonial = async (req, res) => {
    try {
        const userId = req.id // from auth middleware
        const { message, rating } = req.body;

        // Check if user already submitted one (optional)
        const existing = await Testimonial.findOne({ user: userId });
        if (existing) {
            return res.status(400).json({
                success: false,
                message: "You have already submitted a testimonial!",
            });
        }

        const testimonial = await Testimonial.create({
            user: userId,
            message,
            rating,
        });

        res.status(201).json({
            success: true,
            message: "Thank you for your feedback!",
            testimonial,
        });
    } catch (error) {
        console.error("Error creating testimonial:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// ✅ Get all visible testimonials (for homepage)
export const getAllTestimonials = async (req, res) => {
    try {
        const testimonials = await Testimonial.find({ isVisible: true })
            .populate("user", "name role  photoUrl")
            .sort({ createdAt: -1 });

        res.status(200).json({ success: true, testimonials });
    } catch (error) {
        console.error("Error fetching testimonials:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// ✅ Admin: update visibility or rating/message
export const updateTestimonial = async (req, res) => {
    try {
        const { id } = req.params;
        const updated = await Testimonial.findByIdAndUpdate(id, req.body, {
            new: true,
        });
        res.status(200).json({ success: true, updated });
    } catch (error) {
        console.error("Error updating testimonial:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// ✅ Admin: delete testimonial
export const deleteTestimonial = async (req, res) => {
    try {
        const { id } = req.params;
        await Testimonial.findByIdAndDelete(id);
        res.status(200).json({ success: true, message: "Testimonial deleted" });
    } catch (error) {
        console.error("Error deleting testimonial:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

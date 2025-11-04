import mongoose from "mongoose";

const testimonialSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        message: {
            type: String,
            required: true,
            trim: true,
        },
        rating: {
            type: Number,
            min: 1,
            max: 5,
            default: 5,
        },
        isVisible: {
            type: Boolean,
            default: true, // admin can toggle visibility
        },
    },
    { timestamps: true }
);

export const Testimonial = mongoose.model("Testimonial", testimonialSchema);

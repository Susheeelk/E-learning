import React, { useState } from "react";
import { Star } from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "sonner";
import { useCreateTestimonialMutation } from "@/features/api/testimonialApi";

const FeedbackModal = ({ open, onClose }) => {
    const [rating, setRating] = useState(5);
    const [message, setMessage] = useState("");
    const [createTestimonial, { isLoading }] = useCreateTestimonialMutation();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await createTestimonial({ message, rating }).unwrap();
            toast.success(res?.message || "Thank you for your feedback!");
            onClose();
            setMessage("");
            setRating(5);
        } catch (err) {
            toast.error(err?.data?.message || "Failed to submit feedback");
        }
    };

    if (!open) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg w-full max-w-md shadow-lg relative">
                <h2 className="text-xl font-bold mb-4 text-center text-gray-800 dark:text-gray-100">
                    Share Your Feedback
                </h2>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="flex justify-center mb-2">
                        {[1, 2, 3, 4, 5].map((num) => (
                            <Star
                                key={num}
                                onClick={() => setRating(num)}
                                className={`cursor-pointer ${num <= rating ? "text-yellow-500 fill-yellow-500" : "text-gray-400"
                                    }`}
                            />
                        ))}
                    </div>

                    <textarea
                        rows="4"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Write your feedback..."
                        className="border dark:border-gray-600 rounded-md p-2 w-full bg-gray-50 dark:bg-gray-700 dark:text-gray-100"
                        required
                    />

                    <div className="flex justify-between">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                            disabled={isLoading}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" disabled={isLoading}>
                            {isLoading ? "Submitting..." : "Submit"}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default FeedbackModal;

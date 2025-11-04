import React, { useRef } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useGetAllTestimonialsQuery } from "@/features/api/testimonialApi";

const TestimonialCard = ({ testimonial }) => (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 flex flex-col items-center text-center hover:shadow-lg transition h-[350px] justify-between">
        <div>
            <img
                src={
                    testimonial?.user?.photoUrl ||
                    "https://github.com/shadcn.png"
                }
                alt={testimonial?.user?.name || "User"}
                className="h-20 w-20 rounded-full object-cover mb-4 border-2 border-gray-200 dark:border-gray-700"
            />
            <h3 className="font-semibold text-lg text-gray-800 dark:text-gray-100">
                {testimonial?.user?.name || "Anonymous"}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2 capitalize">
                {testimonial?.user?.role || "Student"}
            </p>
            <div className="flex items-center justify-center gap-1 mb-3">
                {Array.from({ length: Math.floor(testimonial?.rating || 0) }).map(
                    (_, idx) => (
                        <Star
                            key={idx}
                            size={16}
                            className="text-yellow-500 fill-yellow-500"
                        />
                    )
                )}
                {testimonial?.rating % 1 !== 0 && (
                    <Star size={16} className="text-yellow-500/50" />
                )}
            </div>
        </div>
        <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed line-clamp-5">
            {testimonial?.message || "No feedback provided."}
        </p>
    </div>
);

const TestimonialPage = () => {
    const carouselRef = useRef(null);
    const { data, isLoading, isError, refetch } = useGetAllTestimonialsQuery();

    const scroll = (direction) => {
        if (carouselRef.current) {
            const width = carouselRef.current.offsetWidth / 2;
            carouselRef.current.scrollBy({
                left: direction === "left" ? -width : width,
                behavior: "smooth",
            });
        }
    };

    if (isLoading)
        return (
            <div className="text-center py-20 text-gray-600 dark:text-gray-300">
                Loading testimonials...
            </div>
        );

    if (isError)
        return (
            <div className="text-center py-20 text-red-500">
                Failed to load testimonials.{" "}
                <button
                    onClick={refetch}
                    className="underline text-blue-500 ml-2 hover:text-blue-600"
                >
                    Retry
                </button>
            </div>
        );

    const testimonials = data?.testimonials || [];

    return (
        <section className="dark:bg-[#141414] py-16 px-4 relative min-h-screen">
            <div className="max-w-7xl mx-auto text-center mb-12">
                <h2 className="md:text-3xl text-2xl font-extrabold text-gray-800 dark:text-gray-100 mb-4">
                    What Our Learners Say
                </h2>
                <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
                    Hear from learners who transformed their careers with our courses.
                </p>
            </div>

            <div className="relative max-w-7xl mx-auto">
                {testimonials.length > 0 ? (
                    <>
                        <div
                            ref={carouselRef}
                            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth px-2"
                        >
                            {testimonials.map((t, idx) => (
                                <div
                                    key={idx}
                                    className="flex-shrink-0 w-[90%] sm:w-[45%] lg:w-[23%] mb-6"
                                >
                                    <TestimonialCard testimonial={t} />
                                </div>
                            ))}
                        </div>

                        <button
                            onClick={() => scroll("left")}
                            className="absolute top-1/2 -translate-y-1/2 left-0 bg-white dark:bg-gray-800 p-2 rounded-full shadow hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                        >
                            <ChevronLeft size={24} />
                        </button>
                        <button
                            onClick={() => scroll("right")}
                            className="absolute top-1/2 -translate-y-1/2 right-0 bg-white dark:bg-gray-800 p-2 rounded-full shadow hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                        >
                            <ChevronRight size={24} />
                        </button>
                    </>
                ) : (
                    <p className="text-gray-500 dark:text-gray-400 text-center text-lg">
                        No testimonials yet. Be the first to share your experience!
                    </p>
                )}
            </div>
        </section>
    );
};

export default TestimonialPage;

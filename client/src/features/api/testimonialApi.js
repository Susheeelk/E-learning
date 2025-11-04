import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const TESTIMONIAL_API = "http://localhost:8080/api/v1/testimonial/";

export const testimonialApi = createApi({
    reducerPath: "testimonialApi",
    baseQuery: fetchBaseQuery({
        baseUrl: TESTIMONIAL_API,
        credentials: "include", // keep cookies for auth
    }),
    tagTypes: ["Testimonial"], // used for cache invalidation
    endpoints: (builder) => ({
        // ✅ Get all visible testimonials (public for homepage)
        getAllTestimonials: builder.query({
            query: () => ({
                url: "",
                method: "GET",
            }),
            providesTags: ["Testimonial"], // helps refetch when invalidated
        }),

        // ✅ Create testimonial (logged-in user)
        createTestimonial: builder.mutation({
            query: (inputData) => ({
                url: "",
                method: "POST",
                body: inputData,
            }),
            invalidatesTags: ["Testimonial"], // auto-refresh testimonials
        }),

        // ✅ Admin update testimonial visibility/message
        updateTestimonial: builder.mutation({
            query: ({ id, updateData }) => ({
                url: `${id}`,
                method: "PUT",
                body: updateData,
            }),
            invalidatesTags: ["Testimonial"],
        }),

        // ✅ Admin delete testimonial
        deleteTestimonial: builder.mutation({
            query: (id) => ({
                url: `${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Testimonial"],
        }),
    }),
});

export const {
    useGetAllTestimonialsQuery,
    useCreateTestimonialMutation,
    useUpdateTestimonialMutation,
    useDeleteTestimonialMutation,
} = testimonialApi;

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    testimonials: [],
};

const testimonialSlice = createSlice({
    name: "testimonialSlice",
    initialState,
    reducers: {
        setTestimonials: (state, action) => {
            state.testimonials = action.payload;
        },
    },
});

export const { setTestimonials } = testimonialSlice.actions;
export default testimonialSlice.reducer;

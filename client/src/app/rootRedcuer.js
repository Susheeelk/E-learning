import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "../features/authSlice";
import { authApi } from "@/features/api/authApi";
import { courseApi } from "@/features/api/courseApi";
import { purchaseApi } from "@/features/api/purchaseApi";
import { courseProgressApi } from "@/features/api/courseProgressApi";

// 🆕 Import testimonial slice and API
import testimonialReducer from "@/features/testimonialSlice";
import { testimonialApi } from "@/features/api/testimonialApi";

// 🆕 Import chat slice and API
import chatReducer from "@/features/chatSlice";
import { chatApi } from "@/features/api/chatApi"; // ✅ Add this

const rootReducer = combineReducers({
    // ✅ APIs
    [authApi.reducerPath]: authApi.reducer,
    [courseApi.reducerPath]: courseApi.reducer,
    [purchaseApi.reducerPath]: purchaseApi.reducer,
    [courseProgressApi.reducerPath]: courseProgressApi.reducer,
    [testimonialApi.reducerPath]: testimonialApi.reducer,
    [chatApi.reducerPath]: chatApi.reducer, // 🔥 THIS WAS MISSING

    // ✅ Regular reducers
    auth: authReducer,
    testimonial: testimonialReducer,
    chat: chatReducer,
});

export default rootReducer;

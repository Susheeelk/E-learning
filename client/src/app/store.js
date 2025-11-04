import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "./rootRedcuer";

// ✅ APIs
import { authApi } from "@/features/api/authApi";
import { courseApi } from "@/features/api/courseApi";
import { purchaseApi } from "@/features/api/purchaseApi";
import { courseProgressApi } from "@/features/api/courseProgressApi";
import { testimonialApi } from "@/features/api/testimonialApi";
import { chatApi } from "@/features/api/chatApi"; // ✅ added chatApi

export const appStore = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(
            authApi.middleware,
            courseApi.middleware,
            purchaseApi.middleware,
            courseProgressApi.middleware,
            testimonialApi.middleware,
            chatApi.middleware
        ),
    devTools: import.meta.env.MODE !== "production", // optional
});

// ✅ Auto-load user session on app start
const initializeApp = async () => {
    await appStore.dispatch(
        authApi.endpoints.loadUser.initiate({}, { forceRefetch: true })
    );
};

initializeApp();

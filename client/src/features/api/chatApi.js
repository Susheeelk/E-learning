import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const chatApi = createApi({
    reducerPath: "chatApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:8080/api/v1",
        credentials: "include",
    }),
    endpoints: (builder) => ({
        // ✅ Send new message
        sendMessage: builder.mutation({
            query: (messageData) => ({
                url: "/chat",
                method: "POST",
                body: messageData, // { courseId, content }
            }),
        }),

        // ✅ Fetch chat messages for a course
        getChatMessages: builder.query({
            query: (courseId) => {
                console.log("🛰️ Chat API request details:", {
                    url: `/chat/${courseId}`,
                    method: "GET",
                    credentials: "include",
                });

                return {
                    url: `/chat/${courseId}`,
                    method: "GET",
                };
            },

            // ✅ Fix: Always return something, not undefined
            transformResponse: (response) => {
                console.log("📩 Raw API response:", response);

                try {
                    if (!response) return { messages: [] };
                    if (response.success) {
                        const messages = response.chat?.messages || response.messages || [];
                        return { messages };
                    }
                    return { messages: [] };
                } catch (err) {
                    console.error("⚠️ transformResponse error:", err);
                    return { messages: [] };
                }
            },
        }),
    }),
});

export const { useSendMessageMutation, useGetChatMessagesQuery } = chatApi;

import { createSlice } from "@reduxjs/toolkit";

const chatSlice = createSlice({
    name: "chat",
    initialState: {
        messages: {}, // { courseId: [msg1, msg2] }
        unread: {},
    },
    reducers: {
        setChatHistory: (state, action) => {
            const { courseId, history } = action.payload;
            state.messages[courseId] = history || [];
            state.unread[courseId] = state.unread[courseId] || 0;
        },
        addMessage: (state, action) => {
            const { courseId, message, fromSelf = false, isChatOpen = true } = action.payload;
            if (!state.messages[courseId]) state.messages[courseId] = [];
            state.messages[courseId].push({ ...message, fromSelf });

            if (!fromSelf && !isChatOpen) {
                state.unread[courseId] = (state.unread[courseId] || 0) + 1;
            }
        },
        clearUnread: (state, action) => {
            const courseId = action.payload;
            state.unread[courseId] = 0;
        },
    },
});

export const { setChatHistory, addMessage, clearUnread } = chatSlice.actions;
export default chatSlice.reducer;

import React, { useState, useEffect, useRef, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { io } from "socket.io-client";
import ReactPlayer from "react-player";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { MessageCircle, X, Lock, PlayCircle, BadgeInfo } from "lucide-react";
import BuyCourseButton from "@/components/BuyCourseButton";
import { useGetCourseDetailWithStatusQuery } from "@/features/api/purchaseApi";
import {
  useSendMessageMutation,
  useGetChatMessagesQuery,
} from "@/features/api/chatApi";
import { setChatHistory, addMessage, clearUnread } from "@/features/chatSlice";

// ✅ Single Socket Instance
const socket = io(import.meta.env.VITE_BACKEND_URL || "http://localhost:8080", {
  withCredentials: true,
  transports: ["websocket"],
  reconnection: true,
});

const CourseDetail = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isChatOpen, setIsChatOpen] = useState(false);

  const { unread } = useSelector((state) => state.chat);
  const unreadCount = unread?.[courseId] || 0;
  const { user } = useSelector((state) => state.auth);
  const { data, isLoading, isError } =
    useGetCourseDetailWithStatusQuery(courseId);

  // ✅ Join course room once per course
  useEffect(() => {
    if (!user?._id || !courseId) return;
    socket.emit("joinCourseRoom", courseId);
  }, [courseId, user?._id]);

  // ✅ Listen for new messages globally
  useEffect(() => {
    if (!user?._id) return;

    const handleReceiveMessage = (msg) => {
      if (!msg) return;

      // Self messages are also received once from server → no duplicate
      const fromSelf = msg.sender?._id === user._id;
      dispatch(
        addMessage({
          courseId: msg.courseId || courseId,
          message: { ...msg, fromSelf },
          isChatOpen,
        })
      );
    };

    socket.off("receiveMessage").on("receiveMessage", handleReceiveMessage);
    return () => socket.off("receiveMessage", handleReceiveMessage);
  }, [dispatch, user?._id, courseId, isChatOpen]);

  const toggleChat = useCallback(() => {
    setIsChatOpen((prev) => {
      const next = !prev;
      if (next) dispatch(clearUnread(courseId));
      return next;
    });
  }, [dispatch, courseId]);

  if (isLoading)
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <p className="text-lg font-medium">Loading course details...</p>
      </div>
    );

  if (isError)
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <p className="text-red-500 text-lg font-medium">
          Failed to load course details
        </p>
      </div>
    );

  const { course, purchased } = data || {};

  const handleContinueCourse = () => {
    if (purchased) navigate(`/course-progress/${courseId}`);
  };

  const previewLecture =
    course?.lectures?.find((lec) => lec.isPreviewFree && lec.videoUrl) ||
    course?.lectures?.[0];

  return (
    <div className="space-y-5 relative">
      {/* Header */}
      <div className="bg-[#2D2F31] text-white">
        <div className="max-w-7xl mx-auto py-8 px-4 md:px-8 flex flex-col gap-2">
          <h1 className="font-bold text-2xl md:text-3xl">
            {course?.courseTitle}
          </h1>
          <p className="text-base md:text-lg">{course?.subtitle}</p>
          <p>
            Created By{" "}
            <span className="text-[#C0C4FC] underline italic">
              {course?.creator?.name}
            </span>
          </p>
          <div className="flex items-center gap-2 text-sm">
            <BadgeInfo size={16} />
            <p>Last updated {course?.createdAt?.split("T")[0]}</p>
          </div>
          <p>Students enrolled: {course?.enrolledStudents?.length || 0}</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto my-5 px-4 md:px-8 flex flex-col lg:flex-row justify-between gap-10">
        <div className="w-full lg:w-2/3 space-y-5">
          <h1 className="font-bold text-xl md:text-2xl">Description</h1>
          <p
            className="text-sm leading-relaxed"
            dangerouslySetInnerHTML={{
              __html: course?.description || "No description available.",
            }}
          />

          <Card>
            <CardHeader>
              <CardTitle>Course Content</CardTitle>
              <CardDescription>
                {course?.lectures?.length || 0} lectures
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {course?.lectures?.length ? (
                course.lectures.map((lecture, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between border-b pb-2 last:border-none"
                  >
                    <div className="flex items-center gap-3 text-sm">
                      <PlayCircle size={16} />
                      <p>{lecture.lectureTitle}</p>
                    </div>
                    {lecture.isPreviewFree ? (
                      <span className="text-xs text-green-600 font-medium">
                        Preview
                      </span>
                    ) : (
                      <Lock size={14} className="text-gray-500" />
                    )}
                  </div>
                ))
              ) : (
                <p className="text-gray-500">No lectures available</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Video + Price */}
        <div className="w-full lg:w-1/3">
          <Card>
            <CardContent className="p-4 flex flex-col">
              <div className="w-full aspect-video mb-4">
                {previewLecture?.videoUrl ? (
                  <ReactPlayer
                    width="100%"
                    height="100%"
                    url={previewLecture.videoUrl}
                    controls
                  />
                ) : (
                  <div className="bg-gray-200 dark:bg-gray-800 w-full h-full flex items-center justify-center">
                    <p className="text-gray-600 dark:text-gray-400">
                      No video available
                    </p>
                  </div>
                )}
              </div>

              <h1 className="font-semibold">
                {previewLecture?.lectureTitle || "Preview Lecture"}
              </h1>
              <Separator className="my-3" />
              <h1 className="text-lg md:text-xl font-semibold">Course Price</h1>
              <p className="text-gray-600 dark:text-gray-400 mb-3">
                ₹{course?.coursePrice || 0}
              </p>
            </CardContent>

            <CardFooter className="flex justify-center p-4">
              {purchased ? (
                <Button onClick={handleContinueCourse} className="w-full">
                  Continue Course
                </Button>
              ) : (
                <BuyCourseButton courseId={courseId} />
              )}
            </CardFooter>
          </Card>
        </div>
      </div>

      {/* Floating Chat */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={toggleChat}
          className="relative bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition"
        >
          {isChatOpen ? <X size={22} /> : <MessageCircle size={22} />}
          {unreadCount > 0 && !isChatOpen && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>

        {isChatOpen && (
          <ChatBox
            socket={socket}
            courseId={courseId}
            instructor={course?.creator}
            setIsChatOpen={setIsChatOpen}
          />
        )}
      </div>
    </div>
  );
};

/* ---------------- ChatBox ---------------- */
/* ---------------- ChatBox ---------------- */
const ChatBox = ({ socket, courseId, instructor, setIsChatOpen }) => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const chatRef = useRef(null);
  const chatMessages = useSelector(
    (state) => state.chat.messages[courseId] || []
  );

  const [inputValue, setInputValue] = useState("");
  const [sendMessage] = useSendMessageMutation();
  const { data: chatData } = useGetChatMessagesQuery(courseId, {
    skip: !courseId,
  });

  // ✅ Load chat history once
  useEffect(() => {
    if (chatData?.messages?.length) {
      dispatch(setChatHistory({ courseId, history: chatData.messages }));
      dispatch(clearUnread(courseId));
    }
  }, [chatData, courseId, dispatch]);

  // ✅ Auto scroll to bottom
  useEffect(() => {
    if (chatRef.current)
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [chatMessages]);

  // ✅ Send message (one source of truth)
  const handleSend = async () => {
    const text = inputValue.trim();
    if (!text) return;

    setInputValue("");
    socket.emit("sendMessage", { courseId, content: text });
  };

  return (
    <div className="absolute bottom-16 right-0 bg-white dark:bg-gray-800 shadow-2xl rounded-lg w-80 max-h-[420px] flex flex-col border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="bg-blue-600 text-white p-3 font-semibold flex justify-between items-center">
        <span>Chat with Instructor</span>
        <button onClick={() => setIsChatOpen(false)}>
          <X size={18} />
        </button>
      </div>

      {/* ✅ Chat Messages */}
      <div ref={chatRef} className="flex-1 p-3 overflow-y-auto text-sm space-y-2">
        {chatMessages.length === 0 && (
          <p className="text-gray-400 text-center mt-4">No messages yet...</p>
        )}

        {chatMessages.map((msg) => {
          // 🔍 Fix sender comparison: handle both populated & non-populated sender
          const senderId =
            typeof msg.sender === "object" ? msg.sender._id : msg.sender;
          const isSelf = senderId === user._id;

          const time = new Date(msg.createdAt).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          });

          const senderName = isSelf
            ? "You"
            : msg.sender?.name || instructor?.name || "Instructor";

          return (
            <div
              key={msg._id}
              className={`flex ${isSelf ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`px-3 py-2 rounded-lg max-w-[75%] ${isSelf
                  ? "bg-blue-600 text-white rounded-br-none"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-bl-none"
                  }`}
              >
                <p className="text-xs opacity-70 mb-1">{senderName}</p>
                <p>{msg.content}</p>
                <p className="text-[10px] mt-1 opacity-60">{time}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* ✅ Message Input */}
      <div className="p-3 border-t flex items-center gap-2">
        <input
          type="text"
          placeholder="Type a message..."
          className="flex-1 p-2 text-sm border rounded-md dark:bg-gray-700 dark:text-white"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <Button size="sm" onClick={handleSend}>
          Send
        </Button>
      </div>
    </div>
  );
};


export default CourseDetail;

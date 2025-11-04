import React, { useState, useEffect, useRef } from "react";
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
import {
  setChatHistory,
  addMessage,
  clearUnread,
} from "@/features/chatSlice";

// ✅ Global socket connection
const socket = io(import.meta.env.VITE_BACKEND_URL || "http://localhost:8080", {
  withCredentials: true,
});

const CourseDetail = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isChatOpen, setIsChatOpen] = useState(false);
  const { unread } = useSelector((state) => state.chat);
  const unreadCount = unread?.[courseId] || 0;

  const { data, isLoading, isError } =
    useGetCourseDetailWithStatusQuery(courseId);
  const { user } = useSelector((state) => state.auth);

  // ✅ Setup socket for real-time chat
  useEffect(() => {
    if (!user?._id || !courseId) return;

    socket.emit("joinCourseRoom", courseId);

    const handleReceive = (newMsg) => {
      // Avoid duplicating self messages
      if (newMsg.sender._id === user._id) return;

      dispatch(
        addMessage({
          courseId,
          message: newMsg,
          fromSelf: false,
          isChatOpen,
        })
      );
    };

    socket.on("receiveMessage", handleReceive);

    return () => {
      socket.off("receiveMessage", handleReceive);
      socket.emit("leaveCourseRoom", courseId);
    };
  }, [socket, user, courseId, dispatch, isChatOpen]);

  // ✅ Toggle chat open/close
  const toggleChat = () => {
    setIsChatOpen((prev) => {
      const next = !prev;
      if (next) dispatch(clearUnread(courseId));
      return next;
    });
  };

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
      {/* Course Banner */}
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

      {/* Course Content */}
      <div className="max-w-7xl mx-auto my-5 px-4 md:px-8 flex flex-col lg:flex-row justify-between gap-10">
        {/* Left */}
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
              {course?.lectures?.length > 0 ? (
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

        {/* Right */}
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

      {/* Floating Chat Icon */}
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

/* -------------------------------------------
   💬 ChatBox Component
-------------------------------------------- */
const ChatBox = ({ socket, courseId, instructor, setIsChatOpen }) => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const chatRef = useRef(null);
  const [inputValue, setInputValue] = useState("");

  const { data, isLoading } = useGetChatMessagesQuery(courseId);
  const [sendMessage] = useSendMessageMutation();

  const storedMessages = useSelector(
    (state) => state.chat.messages[courseId] || []
  );

  const messages =
    storedMessages.length > 0
      ? storedMessages
      : data?.chat?.messages || [];

  // ✅ Load messages to Redux
  useEffect(() => {
    if (data?.chat?.messages?.length) {
      dispatch(setChatHistory({ courseId, history: data.chat.messages }));
      dispatch(clearUnread(courseId));
    }
  }, [data, courseId, dispatch]);

  // ✅ Auto scroll down
  useEffect(() => {
    chatRef.current?.scrollTo({
      top: chatRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  // ✅ Send message handler
  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const text = inputValue.trim();
    const msg = {
      sender: { _id: user._id, name: user.name, role: user.role },
      content: text,
      createdAt: new Date().toISOString(),
    };

    dispatch(addMessage({ courseId, message: msg, fromSelf: true }));
    setInputValue("");

    socket.emit("sendMessage", {
      courseId,
      content: text,
      sender: { _id: user._id, name: user.name, role: user.role },
    });

    try {
      await sendMessage({ courseId, message: text }).unwrap();
    } catch (error) {
      console.error("Send message failed:", error);
    }
  };

  return (
    <div className="absolute bottom-16 right-0 bg-white dark:bg-gray-800 shadow-2xl rounded-lg w-80 max-h-[420px] flex flex-col border border-gray-200 dark:border-gray-700 overflow-hidden">
      {/* Header */}
      <div className="bg-blue-600 text-white p-3 font-semibold flex justify-between items-center">
        <span>Course Chat</span>
        <button onClick={() => setIsChatOpen(false)}>
          <X size={18} className="cursor-pointer" />
        </button>
      </div>

      {/* Messages */}
      <div
        ref={chatRef}
        className="flex-1 p-3 overflow-y-auto text-sm space-y-2"
      >
        {isLoading && (
          <p className="text-gray-400 text-center mt-4">Loading messages...</p>
        )}

        {!isLoading && messages.length === 0 && (
          <p className="text-gray-400 text-center mt-4">No messages yet...</p>
        )}

        {messages.map((msg, idx) => {
          const isSelf = msg.sender?._id === user._id;
          const senderRole = msg.sender?.role;
          const displayName =
            senderRole === "instructor"
              ? "Instructor"
              : senderRole === "student"
              ? "User"
              : msg.sender?.name || "User";

          const time = msg.createdAt
            ? new Date(msg.createdAt).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })
            : "";

          return (
            <div
              key={idx}
              className={`flex ${isSelf ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`px-3 py-2 rounded-lg max-w-[75%] ${
                  isSelf
                    ? "bg-blue-600 text-white rounded-br-none"
                    : "bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-bl-none"
                }`}
              >
                {!isSelf && (
                  <p className="text-xs font-semibold mb-1 opacity-80">
                    {displayName}
                  </p>
                )}
                <p>{msg.content}</p>
                <p className="text-[10px] text-right mt-1 opacity-70">{time}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Input */}
      <div className="p-3 border-t border-gray-200 dark:border-gray-700 flex items-center gap-2">
        <input
          type="text"
          placeholder="Type a message..."
          className="flex-1 p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring focus:ring-blue-400 dark:bg-gray-700 dark:text-white"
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

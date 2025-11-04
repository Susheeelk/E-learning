import jwt from "jsonwebtoken";

const isAuthenticated = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({
        message: "User not authenticated",
        success: false,
      });
    }
    const decode = await jwt.verify(token, process.env.SECRET_KEY);
    if (!decode) {
      return res.status(401).json({
        message: "Invalid token",
        success: false,
      });
    }
    req.id = decode.userId;
    next();
  } catch (error) {
    console.log(error);
  }
};


// Socket.io middleware
export const isAuthenticatedSocket = async (socket) => {
  try {
    // First check if token sent via auth
    let token = socket.handshake.auth?.token;

    // ✅ Fallback: read token directly from cookie header
    if (!token && socket.handshake.headers.cookie) {
      const cookieHeader = socket.handshake.headers.cookie;
      const match = cookieHeader.match(/token=([^;]+)/);
      if (match) token = match[1];
    }

    if (!token) throw new Error("No token provided");

    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    socket.userId = decoded.userId;

  } catch (error) {
    console.error("Socket authentication failed:", error.message);
    throw new Error("Authentication error");
  }
};



export default isAuthenticated;

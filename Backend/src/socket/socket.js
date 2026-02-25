import { Server } from "socket.io";
import cookie from "cookie";
import jwt from "jsonwebtoken";
import { createChatbot, findChat } from "../dao/aiChatbot.dao.js"; // adjust path if needed
import config from "../config/config.js";




function setupSocket(server) {

    const io = new Server(server, {});

    io.use((socket, next) => {
        const cookies = socket.request.headers.cookie;
        const { token } = cookie.parse(cookies || "");

        if (!token) {
            return next(new Error("Authentication error"));
        }

        try {
            const decoded = jwt.verify(token, config.JWT_SECRET_KEY);
            socket.user = decoded;
            next();
        } catch (err) {
            return next(new Error("Authentication error"));
        }
        console.log("RAW COOKIE:", cookies);
    console.log("PARSED TOKEN:", token);
    console.log("SECRET:", process.env.JWT_SECRET);
    });
    
    io.on("connection", (socket) => {

        console.log("User connected:", socket.user._id);

        // Save chatbot message
        socket.on("chatbot-message", async (data) => {

            const { inputText, aiText, sessionId } = data;

            await createChatbot({
                user: socket.user._id,
                inputText,
                aiText,
                sessionId
            });

            socket.emit("chatbot-response", {
                inputText,
                aiText,
                sessionId
            });
        });

        // Fetch previous chat
        socket.on("get-chat-history", async (sessionId) => {

            const chats = await findChat({
                user: socket.user._id,
                sessionId
            });

            socket.emit("chat-history", chats);
        });

        socket.on("disconnect", () => {
            console.log("User disconnected");
        });
    });
}

export default setupSocket;

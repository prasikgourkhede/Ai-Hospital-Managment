import { io } from "socket.io-client";
import config from "../config/config.js";

const socket = io("http://localhost:3000", {
    transports: ["websocket"],   // 🔥 important
    extraHeaders: {
      Cookie: config.JWT_SECRET_KEY
    }
  });
  

socket.on("connect", () => {
  console.log("Connected:", socket.id);

  socket.emit("healthcare_message", {
    inputText: "I have fever",
    aiText: "Take rest",
    sessionId: "123"
  });
});

socket.on("healthcare_response", (data) => {
  console.log("Response:", data);
});

socket.on("connect_error", (err) => {
  console.log("Error:", err.message);
});

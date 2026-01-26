const http = require("http");
const { Server } = require("socket.io");

const PORT = process.env.WS_PORT || 8080;

const server = http.createServer();
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

const ROOMS = ["general", "random", "dev"];
let userCounts = {
  general: 0,
  random: 0,
  dev: 0
};

io.on("connection", (socket) => {
  console.log(`[BACKEND] Client connected: ${socket.id}`);

  // Automatically join user to 'general' room
  socket.join("general");
  userCounts["general"]++;
  io.to("general").emit("user_count", userCounts["general"]);
  console.log(`[BACKEND] User joined general - Total: ${userCounts["general"]}`);

  socket.on("join_room", (roomName) => {
    if (!ROOMS.includes(roomName)) {
      console.log(`[BACKEND] Invalid room: ${roomName}`);
      return;
    }

    // Get current rooms for this socket
    const currentRooms = Array.from(socket.rooms).filter(room => ROOMS.includes(room));

    // Leave previous room
    currentRooms.forEach(room => {
      socket.leave(room);
      userCounts[room]--;
      io.to(room).emit("user_count", userCounts[room]);
      console.log(`[BACKEND] User left ${room} - Total: ${userCounts[room]}`);
    });

    // Join new room
    socket.join(roomName);
    userCounts[roomName]++;
    io.to(roomName).emit("user_count", userCounts[roomName]);
    console.log(`[BACKEND] User joined ${roomName} - Total: ${userCounts[roomName]}`);
  });

  socket.on("chat", (msg) => {
    const currentRoom = Array.from(socket.rooms).find(room => ROOMS.includes(room)) || "general";
    console.log(`[BACKEND] Message in ${currentRoom}: ${msg}`);
    // Broadcast to all EXCEPT the sender
    socket.broadcast.to(currentRoom).emit("chat", msg);
  });

  socket.on("disconnect", () => {
    const currentRooms = Array.from(socket.rooms).filter(room => ROOMS.includes(room));
    currentRooms.forEach(room => {
      userCounts[room]--;
      io.to(room).emit("user_count", userCounts[room]);
    });
    console.log(`[BACKEND] Client disconnected: ${socket.id}`);
  });
});

server.listen(PORT, () => {
  console.log(`[BACKEND] Socket.IO server running on http://0.0.0.0:${PORT}`);
});

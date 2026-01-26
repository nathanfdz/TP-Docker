const http = require("http");
const { Server } = require("socket.io");
const { createClient } = require("redis");
const { createAdapter } = require("@socket.io/redis-adapter");

const PORT = process.env.WS_PORT || 8080;
const REDIS_URL = process.env.REDIS_URL || "redis://redis:6379";

const server = http.createServer();
const io = new Server(server, {
  path: "/socket/",
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

const ROOMS = ["general", "random", "dev"];

// Initialize Redis clients
async function initializeRedis() {
  try {
    const pubClient = createClient({ url: REDIS_URL });
    const subClient = pubClient.duplicate();

    await Promise.all([
      pubClient.connect(),
      subClient.connect()
    ]);

    io.adapter(createAdapter(pubClient, subClient));
    console.log(`[BACKEND] Redis connected at ${REDIS_URL}`);
  } catch (err) {
    console.error(`[BACKEND] Redis connection error: ${err.message}`);
    process.exit(1);
  }
}

io.on("connection", (socket) => {
  console.log(`[BACKEND] Client connected: ${socket.id}`);

  // Automatically join user to 'general' room
  socket.join("general");
  console.log(`[BACKEND] User joined general`);
  broadcastUserCount("general");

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
      console.log(`[BACKEND] User left ${room}`);
      broadcastUserCount(room);
    });

    // Join new room
    socket.join(roomName);
    console.log(`[BACKEND] User joined ${roomName}`);
    broadcastUserCount(roomName);
  });

  socket.on("chat", (msg) => {
    const currentRoom = Array.from(socket.rooms).find(room => ROOMS.includes(room)) || "general";
    console.log(`[BACKEND] Message in ${currentRoom}: ${msg}`);
    // Broadcast to all EXCEPT the sender (works with Redis adapter too)
    socket.broadcast.to(currentRoom).emit("chat", msg);
  });

  socket.on("disconnect", () => {
    const currentRooms = Array.from(socket.rooms).filter(room => ROOMS.includes(room));
    currentRooms.forEach(room => {
      console.log(`[BACKEND] Updating user count for ${room}`);
      broadcastUserCount(room);
    });
    console.log(`[BACKEND] Client disconnected: ${socket.id}`);
  });
});

function broadcastUserCount(room) {
  io.to(room).emit("user_count", io.sockets.adapter.rooms.get(room)?.size || 0);
}

// Initialize Redis and start server
initializeRedis().then(() => {
  server.listen(PORT, () => {
    console.log(`[BACKEND] Socket.IO server running on http://0.0.0.0:${PORT}/socket/`);
  });
});

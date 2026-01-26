const WebSocket = require('ws');
const http = require('http');

const PORT = process.env.WS_PORT || 8080;

const server = http.createServer();
const wss = new WebSocket.Server({ server });

let connectedUsers = 0;

wss.on('connection', (ws) => {
  connectedUsers++;
  console.log(`[BACKEND] Client connected - Total users: ${connectedUsers}`);
  
  // Broadcast user count to all clients
  broadcastUserCount();

  ws.on('message', (message) => {
    console.log(`[BACKEND] Message received: ${message}`);
    
    // Broadcast message to all OTHER connected clients (exclude sender)
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN && client !== ws) {
        client.send(JSON.stringify({
          type: 'message',
          data: message
        }));
      }
    });
  });

  ws.on('close', () => {
    connectedUsers--;
    console.log(`[BACKEND] Client disconnected - Total users: ${connectedUsers}`);
    
    // Broadcast updated user count to all remaining clients
    broadcastUserCount();
  });

  ws.on('error', (error) => {
    console.error(`[BACKEND] WebSocket error: ${error.message}`);
  });
});

function broadcastUserCount() {
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify({
        type: 'userCount',
        count: connectedUsers
      }));
    }
  });
}

server.listen(PORT, () => {
  console.log(`[BACKEND] WebSocket server running on ws://0.0.0.0:${PORT}`);
});

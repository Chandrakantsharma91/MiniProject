const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'public')));

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  socket.on('playerMove', (data) => {
    socket.broadcast.emit('playerMoved', data);
  });
});

server.listen(3000, () => {
  console.log('VR server running on http://localhost:3000');
});

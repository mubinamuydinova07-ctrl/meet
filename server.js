const express = require('express');
const http = require('http');
const path = require('path');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;
const MAX_PARTICIPANTS = Math.min(Math.max(Number(process.env.MAX_PARTICIPANTS) || 8, 2), 12);
const rooms = new Map();

const iceServers = [
  { urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }
];

if (process.env.TURN_URL) {
  iceServers.push({
    urls: process.env.TURN_URL,
    username: process.env.TURN_USERNAME || '',
    credential: process.env.TURN_CREDENTIAL || ''
  });
}

app.get('/api/config', (req, res) => {
  res.json({ iceServers, maxParticipants: MAX_PARTICIPANTS });
});

app.get('/api/health', (req, res) => {
  res.json({ ok: true, rooms: rooms.size });
});

app.use(express.static(path.join(__dirname, 'public'), { index: false }));

app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

function cleanRoomId(value) {
  return typeof value === 'string' && /^[A-Za-z0-9_-]{3,32}$/.test(value) ? value : null;
}

function cleanName(value) {
  const name = typeof value === 'string' ? value.trim().slice(0, 32) : '';
  return name || 'Guest';
}

function cleanText(value) {
  return typeof value === 'string' ? value.trim().slice(0, 500) : '';
}

io.on('connection', (socket) => {
  let currentRoom = null;

  socket.on('join-room', (payload = {}, ack) => {
    const roomId = cleanRoomId(payload.roomId);
    if (!roomId) {
      if (typeof ack === 'function') ack({ error: 'Invalid meeting link.' });
      return;
    }

    const room = rooms.get(roomId) || new Map();
    if (room.size >= MAX_PARTICIPANTS) {
      if (typeof ack === 'function') ack({ error: 'This meeting is full.' });
      return;
    }

    const me = {
      id: socket.id,
      name: cleanName(payload.name),
      muted: false,
      cameraOff: false,
      sharing: false
    };

    room.set(socket.id, me);
    rooms.set(roomId, room);
    socket.join(roomId);
    currentRoom = roomId;

    const peers = [...room.values()].filter((peer) => peer.id !== socket.id);
    socket.emit('room-state', { me, peers, roomId });
    socket.to(roomId).emit('user-joined', me);

    if (typeof ack === 'function') ack({ ok: true });
  });

  socket.on('signal', (payload = {}) => {
    if (!currentRoom || typeof payload.to !== 'string') return;
    const room = rooms.get(currentRoom);
    if (!room || !room.has(socket.id) || !room.has(payload.to)) return;
    io.to(payload.to).emit('signal', { from: socket.id, data: payload.data });
  });

  socket.on('peer-state', (payload = {}) => {
    if (!currentRoom) return;
    const room = rooms.get(currentRoom);
    const me = room && room.get(socket.id);
    if (!me) return;

    for (const key of ['muted', 'cameraOff', 'sharing']) {
      if (typeof payload[key] === 'boolean') me[key] = payload[key];
    }
    if (typeof payload.name === 'string') me.name = cleanName(payload.name);

    socket.to(currentRoom).emit('peer-state', {
      id: socket.id,
      name: me.name,
      muted: me.muted,
      cameraOff: me.cameraOff,
      sharing: me.sharing
    });
  });

  socket.on('chat-message', (value) => {
    if (!currentRoom) return;
    const text = cleanText(value);
    if (!text) return;
    const me = rooms.get(currentRoom)?.get(socket.id);
    io.to(currentRoom).emit('chat-message', {
      id: socket.id,
      name: me ? me.name : 'Guest',
      text,
      time: Date.now()
    });
  });

  socket.on('disconnecting', () => {
    if (!currentRoom) return;
    const room = rooms.get(currentRoom);
    if (!room) return;
    room.delete(socket.id);
    socket.to(currentRoom).emit('user-left', { id: socket.id });
    if (room.size === 0) rooms.delete(currentRoom);
  });
});

server.listen(PORT, () => {
  console.log(`Meetly is running on port ${PORT}`);
});

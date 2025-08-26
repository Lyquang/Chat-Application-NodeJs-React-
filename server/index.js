const http = require('http');
const express = require('express');
const socketio = require('socket.io');
const cors = require('cors');

const { addUser, removeUser, getUser, getUsersInRoom } = require('./users');

const router = require('./router');

const app = express();
const server = http.createServer(app);
const io = socketio(server);

app.use(cors());
app.use(router);

io.on('connect', (socket) => {
    // console.log("User joined at be:", user);
    socket.on('join', ({ fullName, roomId }, callback) => {
    const { error, user } = addUser({ id: socket.id, fullName, roomId });
    if(error) return callback(error);

    socket.join(user.roomId);

    socket.emit('message', { user: 'admin', text: `${user.fullName}, welcome to room ${user.roomId}.`});
    socket.broadcast.to(user.roomId).emit('message', { user: 'admin', text: `${user.fullName} has joined!` });

    io.to(user.roomId).emit('roomData', { roomId: user.roomId, users: getUsersInRoom(user.roomId) });


    callback();
  });

  socket.on('sendMessage', (message, callback) => {
    const user = getUser(socket.id);

    io.to(user.roomId).emit('message', { user: user.fullName, text: message });

    callback();
  });

  socket.on('disconnect', () => {
    const user = removeUser(socket.id);

    if(user) {
      io.to(user.roomId).emit('message', { user: 'Admin', text: `${user.fullName} has left.` });
      io.to(user.roomId).emit('roomData', { roomId: user.roomId, users: getUsersInRoom(user.roomId)});
    }
  })

});

server.listen(process.env.PORT || 5000, () => console.log(`Server has started.`));
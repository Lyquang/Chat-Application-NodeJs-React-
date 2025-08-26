const users = [];

const addUser = ({ id, fullName, roomId }) => {
  fullName = fullName.trim().toLowerCase();
  roomId = roomId.trim().toLowerCase();

  const existingUser = users.find((user) => user.roomId === roomId && user.fullName === fullName);

  if(!fullName || !roomId) return { error: 'Username and room are required.' };
  if(existingUser) return { error: 'Username is taken.' };

  const user = { id, fullName, roomId };

  users.push(user);

  return { user };
}

const removeUser = (id) => {
  const index = users.findIndex((user) => user.id === id);

  if(index !== -1) return users.splice(index, 1)[0];
}

const getUser = (id) => users.find((user) => user.id === id);

const getUsersInRoom = (roomId) => users.filter((user) => user.roomId === roomId);

module.exports = { addUser, removeUser, getUser, getUsersInRoom };
import React, { useState, useEffect } from "react";
import queryString from "query-string";
import io from "socket.io-client";

import TextContainer from "../TextContainer/TextContainer";
import Messages from "../Messages/Messages";
import InfoBar from "../InfoBar/InfoBar";
import Input from "../Input/Input";

import "./Chat.css";

const ENDPOINT = "http://localhost:5000/";

let socket;

const Chat = ({ location }) => {
  const [fullName, setFullName] = useState("");
  const [roomId, setRoomId] = useState("");
  const [users, setUsers] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const { fullName, roomId } = queryString.parse(location.search);

    socket = io(ENDPOINT);

    setRoomId(roomId);
    setFullName(fullName);
    console.log("user joined at fe:", fullName, roomId);

    socket.emit("join", { fullName, roomId }, (error) => {
      console.log("name and roomId", fullName, roomId);
      if (error) {
        alert(error);
      }
    });
  }, [ENDPOINT, location.search]);

    useEffect(() => {
      socket.on('message', message => {
        setMessages(messages => [ ...messages, message ]);
      });

      socket.on("roomData", ({ users }) => {
        setUsers(users);
      });
  }, []);

  const sendMessage = (event) => {
    event.preventDefault();

    if (message) {
      socket.emit("sendMessage", message, () => setMessage(""));
    }
  };

  return (
    <div className="outerContainer">
      <div className="container">
        <InfoBar roomId={roomId} />
        <Messages messages={messages} fullName={fullName} />
        <Input
          message={message}
          setMessage={setMessage}
          sendMessage={sendMessage}
        />
      </div>
      <TextContainer users={users} />
    </div>
  );
};

export default Chat;

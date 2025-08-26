import React, { useState } from 'react';
import { Link } from "react-router-dom";

import './Join.css';

export default function SignIn() {
  const [fullName, setFullName] = useState('');
  const [roomId, setRoomId] = useState('');

  return (
    <div className="joinOuterContainer">
      <div className="joinInnerContainer">
        <h1 className="heading">Join</h1>
        <div>
          <input placeholder="FullName" className="joinInput" type="text" onChange={(event) => setFullName(event.target.value)} />
        </div>
        <div>
          <input placeholder="RoomId" className="joinInput  mt-20" type="text" onChange={(event) => setRoomId(event.target.value)} />
        </div>
        <Link onClick={e => (!fullName || !roomId) ? e.preventDefault() : null} to={`/chat?fullName=${fullName}&roomId=${roomId}`}>
          <button className={'button mt-20'} type="submit">Sign In</button>
        </Link>
      </div>
    </div>
  );
}

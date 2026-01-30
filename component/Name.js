"use client"

import { useState } from "react";

const Name = () => {
const [name, setCount] = useState("hulk");
const changeName = () => setCount("spider");
  return (
    <div>
      <h1>{name}</h1>
      <button onClick={changeName}>changer Name</button>
    </div>
  )
}

export default Name;

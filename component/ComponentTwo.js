

"use client";
import { useState } from "react";

import ComponentTwo from "./ComponentTwo";

const App = () => {  
  const [count, setCount] = useState(0);

  return (
    <section>
      <ComponentTwo count={count} onClickHandler={() => setCount(count + 1)} />
    </section>
    );
};

const ComponentTwo = ({ count, onClickHandler }) => {
  const handleClick = () => {
    onClickHandler();
  };
  return (
    <div>
      <p>{count}</p>
      <button onClick={handleClick}>Increment</button>
    </div>
  );
};

export default App;
"use client";
import { useState } from "react";
fetch("");
const Sum = (props) => {
  const [count, setCount] = useState(0);
};

return (
  <div className="flex-column">
    <button onClick={() => setCount(count + 1)}>add</button>
    <button onClick={() => setCount(count - 1)}>minus</button>
    <Link href="https://restcountries.com/v3.1/independent?status=true"></Link>
  </div>
);
export default Sum;

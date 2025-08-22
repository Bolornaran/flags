"use client";
import { useState ,useEffect} from "react";

const Page = () => {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [operator, setOperator] = useState("+");
  const [result, setResult] = useState("");

  const handleSelect = (event) => {
    setOperator(event.target.value);
  };

  const resultNumbers = () => {
    if (operator === "+") {
      setResult(Number(num1) + Number(num2));
    } else if (operator === "-") {
      setResult(Number(num1) - Number(num2));
    } else if (operator === "*") {
      setResult(Number(num1) * Number(num2));
    } else {
      setResult(Number(num1) / Number(num2));
    }
  };

  useEffect(()=>{
   resultNumbers()
  },[num1,num2,operator])

  return (
    <div>
      <input
        placeholder="num1"
        type="number"
        value={num1}
        onChange={(e) => {
          setNum1(e.target.value);
        }}
      />
      <select onChange={(e) => handleSelect(e)} value={operator}>
        <option value="+">+</option>
        <option value="-">-</option>
        <option value="*">*</option>
        <option value="/">/</option>
      </select>
      <input
        placeholder="num2"
        type="number"
        value={num2}
        onChange={(e) => {
          setNum2(e.target.value);
        }}
      />
       <button onClick={() => resultNumbers()}>=</button>
      <p>result: {result}</p>
    </div>
  );
};
export default Page;

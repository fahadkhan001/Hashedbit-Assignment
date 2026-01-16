import { useState } from "react";
import "./App.css";

function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");

  const calculate = (op) => {
    const a = Number(num1);
    const b = Number(num2);

    if (op === "/" && b === 0) {
      setResult("❌ Division by zero");
      return;
    }

    let res;
    switch (op) {
      case "+":
        res = a + b;
        break;
      case "-":
        res = a - b;
        break;
      case "*":
        res = a * b;
        break;
      case "/":
        res = a / b;
        break;
      default:
        return;
    }

    setResult(Number.isInteger(res) ? res : res.toFixed(2));
  };

  return (
    <div className="app">
      <div className="calculator">
        <h2>Calculator</h2>

        <input
          type="number"
          placeholder="Enter first number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
        />

        <input
          type="number"
          placeholder="Second number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
        />

        <div className="buttons">
          <button className="add" onClick={() => calculate("+")}>+</button>
          <button className="sub" onClick={() => calculate("-")}>−</button>
          <button className="mul" onClick={() => calculate("*")}>×</button>
          <button className="div" onClick={() => calculate("/")}>÷</button>
        </div>

        <div className="result">
          <span>Result</span>
          <p>{result}</p>
        </div>
      </div>
    </div>
  );
}

export default Calculator;

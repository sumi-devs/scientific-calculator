import React, { useState } from "react";
import "./Calculator.css";

function Calculator() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput("");
    setResult("");
  };

  const handleBackspace = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  const handleEvaluate = () => {
    try {
      let expression = input
        .replace(/sin/g, "Math.sin")
        .replace(/cos/g, "Math.cos")
        .replace(/tan/g, "Math.tan")
        .replace(/log/g, "Math.log10")
        .replace(/ln/g, "Math.log")
        .replace(/√/g, "Math.sqrt");

      const evalResult = eval(expression);
      setResult(evalResult.toString());
    } catch {
      setResult("Error");
    }
  };

  return (
    <div className="calculator">
      <div className="displayWindow">
        <div className="expression">{input || "0"}</div>
        <div className="result">{result}</div>
      </div>

      <div className="keysWindow">
        <div className="keys_scientific">
          <button onClick={() => handleClick("sin(")}>sin</button>
          <button onClick={() => handleClick("cos(")}>cos</button>
          <button onClick={() => handleClick("tan(")}>tan</button>
          <button onClick={() => handleClick("log(")}>log</button>
          <button onClick={() => handleClick("ln(")}>ln</button>
          <button onClick={() => handleClick("√(")}>√</button>
        </div>

        <div className="line"></div>

        <div className="keys_basic">
          <button className="number" onClick={() => handleClick("7")}>7</button>
          <button className="number" onClick={() => handleClick("8")}>8</button>
          <button className="number" onClick={() => handleClick("9")}>9</button>
          <button onClick={() => handleClick("/")}>/</button>

          <button className="number" onClick={() => handleClick("4")}>4</button>
          <button className="number" onClick={() => handleClick("5")}>5</button>
          <button className="number" onClick={() => handleClick("6")}>6</button>
          <button onClick={() => handleClick("*")}>*</button>

          <button className="number" onClick={() => handleClick("1")}>1</button>
          <button className="number" onClick={() => handleClick("2")}>2</button>
          <button className="number" onClick={() => handleClick("3")}>3</button>
          <button onClick={() => handleClick("-")}>-</button>

          <button className="number" onClick={() => handleClick("0")}>0</button>
          <button onClick={() => handleClick(".")}>.</button>
          <button className="equal" onClick={handleEvaluate}>=</button>
          <button onClick={() => handleClick("+")}>+</button>

          <button onClick={handleClear}>C</button>
          <button onClick={handleBackspace}>←</button>
          <button onClick={() => handleClick("(")}>(</button>
          <button onClick={() => handleClick(")")}>)</button>
        </div>
      </div>
    </div>
  );
}

export default Calculator;

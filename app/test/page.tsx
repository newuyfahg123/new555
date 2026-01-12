"use client";

import { useState } from "react";

export default function Page() {
  const [num1, setNum1] = useState<number>(0);
  const [num2, setNum2] = useState<number>(0);
  const [operator, setOperator] = useState<string>("+");
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    let res = 0;
    switch (operator) {
      case "+":
        res = num1 + num2;
        break;
      case "-":
        res = num1 - num2;
        break;
      case "*":
        res = num1 * num2;
        break;
      case "/":
        res = num2 !== 0 ? num1 / num2 : NaN;
        break;
    }

    setResult(res);
  };

  return (
    <div className="min-h-screen flex flex-col justify-center px-5 bg-gray-200">
      <div className="my-6 bg-white p-6 rounded-lg shadow-md ">
        <h1 className="text-blue-500 text-2xl font-bold">ทดสอบ :</h1>

        <div className="mb-2">
          ป้อนเลข 1 :
          <input
            type="number"
            className="border w-full p-1 mt-1"
            onChange={(e) => setNum1(Number(e.target.value))}
          />
        </div>

        <div className="mb-2">
          เลือกเครื่องหมาย :
          <select
            className="border w-full p-1 mt-1"
            onChange={(e) => setOperator(e.target.value)}
          >
            <option value="+">+</option>
            <option value="-">-</option>
            <option value="*">*</option>
            <option value="/">/</option>
          </select>
        </div>

        <div className="mb-2">
          ป้อนเลข 2 :
          <input
            type="number"
            className="border w-full p-1 mt-1"
            onChange={(e) => setNum2(Number(e.target.value))}
          />
        </div>

        <button
          onClick={calculate}
          className="bg-blue-500 text-white w-full py-2 mt-3 rounded">
            Calculate 
        </button>

        {result !== null && (
          <div className="mt-4 font-bold text-center">
            ผลลัพธ์ {num1} {operator} {num2} = {result}
          </div>
        )}
      </div>
    </div>
  );
}

"use client";
import { useState } from "react";

export default function Page() {
  const [weight, setWeight] = useState(0);   // kg
  const [height, setHeight] = useState(0);   // cm
  const [bmi, setBmi] = useState<number | null>(null);
  const [result, setResult] = useState("");

  const calculateBMI = () => {
    if (weight <= 0 || height <= 0) return;

    const heightM = height / 100;
    const bmiValue = weight / (heightM * heightM);

    setBmi(bmiValue);

    if (bmiValue < 18.5) setResult("น้ำหนักต่ำกว่าเกณฑ์ ");
    else if (bmiValue < 23) setResult("น้ำหนักสมส่วน");
    else if (bmiValue < 25) setResult("น้ำหนักเกินมาตรฐาน");
    else if (bmiValue < 30) setResult("น้ำหนักอยู่ในเกณฑ์อ้วน");
    else setResult("น้ำหนักอยู่ในเกณฑ์อ้วนมาก");
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-200 px-5">
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-blue-500 text-2xl font-bold mb-4">
          คำนวณค่า BMI
        </h1>

        <label className="block mb-1 font-medium">
          น้ำหนัก (กิโลกรัม)
        </label>
        <input
          type="number"
          min={0}
          value={weight}
          onChange={(e) => setWeight(Number(e.target.value) || 0)}
          className="w-full border rounded px-2 py-1 mb-3"
        />

        <label className="block mb-1 font-medium">
          ส่วนสูง (เซนติเมตร)
        </label>
        <input
          type="number"
          min={0}
          value={height}
          onChange={(e) => setHeight(Number(e.target.value) || 0)}
          className="w-full border rounded px-2 py-1 mb-3"
        />

        <button
          onClick={calculateBMI}
          className="w-full bg-blue-500 hover:bg-blue-700 text-white py-2 rounded font-bold px-2 py-1 mb-3 ">
          คำนวณ BMI
        </button>

        {bmi && (
          <div className="mt-4 text-center">
            <p className="text-xl font-bold">
              ค่า BMI: {bmi.toFixed(2)}
            </p>
            <p className="text-lg text-red-500 font-semibold">
              ผลลัพธ์: {result}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
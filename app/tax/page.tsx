"use client";
import React, { useState } from "react";
//1.ช่วงของภาษี
 
interface TaxBracket {
  min: number;
  max: number | null;
  rate: number;
}
 
const taxBrackets: TaxBracket[] = [
  { min: 0, max: 150000, rate: 0 },
  { min: 150000, max: 300000, rate: 0.05 },
  { min: 300000, max: 500000, rate: 0.1 },
  { min: 500000, max: 750000, rate: 0.15 },
  { min: 750000, max: 1000000, rate: 0.2 },
  { min: 1000000, max: 2000000, rate: 0.25 },
  { min: 2000000, max: 5000000, rate: 0.3 },
  { min: 5000000, max: null, rate: 0.35 },
];
 
interface TaxResult {
  totalTax: number;
  details: {
    bracket: string;
    amount: number;
    tax: number;
    rate: number;
  }[];
}
 
//2.ฟังชั่นคำนวณภาษี
 
const calculateTax = (income: number): TaxResult => {
  let remainingIncome = income;
  let totalTax = 0;
  const brackets: TaxResult["details"] = [];
 
  for (const bracket of taxBrackets) {
    if (remainingIncome <= 0) break;
 
    const bracketMax = bracket.max ?? Infinity;
    const taxableAmount = Math.min(remainingIncome, bracketMax - bracket.min);
    if (taxableAmount > 0) {
      const taxInBracket = taxableAmount * bracket.rate;
      totalTax += taxInBracket;
      brackets.push({
        bracket: `${bracket.min} - ${bracket.max ?? "∞"}`,
        amount: taxableAmount,
        tax: taxInBracket,
        rate: bracket.rate,
      });
      remainingIncome -= taxableAmount;
    }
  }
  //3.ผลลัพธ์การคำนวณภาษี
  return { totalTax, details: brackets };
};
 
//หน้าคำนวณภาษี
 
export default function page() {
  // react state
  const [income, setIncome] = useState<number>(0);
  const [result, setResult] = useState<TaxResult | null>(null);
 
  const handleCalculate = () => {
    const taxResult = calculateTax(income);
    setResult(taxResult);
  };
 
  console.log(income);
 
  return (
    <div className="min-h-screen flex flex-col justify-center px-5 bg-gray-200">
      <div className="my-6 bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-blue-500 text-2xl font-bold">
          คำนวณภาษีเงินได้บุคคลธรรมดา
        </h1>
        <label
          htmlFor="income"
          className="block mb-2 text-xl font-medium text-gray-900 dark:text-white"
        >
          รายได้ต่อปี (บาท)
        </label>
        <input
          type="number"
          value={income}
          onChange={(e) => setIncome(parseFloat(e.target.value))}
          className="bg-gray-50 py-1 px-2 border rounded-md"
        />
        <button
          onClick={handleCalculate}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-4 rounded ms-2"
        >
          คำนวณภาษี
        </button>
 
        <table className="table-auto border-collapse w-full mt-4">
          <thead>
            <tr className="bg-blue-500 text-white">
              <th className="border p-4 text-white">ช่วงของภาษี</th>
              <th className="border p-4 text-white">จำนวนเงิน</th>
              <th className="border p-4 text-white">ภาษี</th>
            </tr>
          </thead>
          <tbody>
            {result?.details.map((detail) => (
              <tr key={detail.bracket}>
                <td className="border p-4">{detail.bracket}</td>
                <td className="border p-4">{detail.amount}</td>
                <td className="border p-4">{detail.tax}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h1 className="text-red-500 text-2xl font-bold mt-2">
          ภาษีทั้งหมดที่ต้องจ่าย: {result?.totalTax}
        </h1>
      </div>
    </div>
  );
}
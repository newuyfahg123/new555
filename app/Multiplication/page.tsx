"use client";
import { useState } from "react";

export default function Home() {
  const [number, setNumber] = useState(2);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-blue-200 to-indigo-300 px-6 py-10">
      
      {/* ===== หัวข้อ ===== */}
      <h1 className="text-center text-3xl font-extrabold text-blue-800 mb-10">
        แม่สูตรคูณ
      </h1>

      {/* ===== แม่สูตรคูณ ===== */}
      <div className="mx-auto max-w-xl bg-white rounded-3xl shadow-xl p-8 mb-10">
        <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">

        </h2>

        <div className="flex items-center justify-center mb-6">
          <label className="mr-3 text-lg font-medium text-gray-700">
            ป้อนแม่สูตรคูณ :
          </label>
          <input
            type="number"
            min={1}
            value={number}
            onChange={(e) => setNumber(Number(e.target.value))}
            className="w-24 text-center text-lg px-3 py-2 border-2 border-blue-300
                       rounded-lg focus:outline-none focus:ring-2
                       focus:ring-blue-400"
          />
        </div>

        {/* ===== ตาราง ===== */}
        <div className="overflow-hidden rounded-xl border border-blue-200">
          <table className="w-full text-center border-collapse">
            <tbody>
              {Array.from({ length: 12 }, (_, i) => (
                <tr
                  key={i}
                  className="odd:bg-blue-50 even:bg-blue-100 hover:bg-blue-200 transition"
                >
                  <td className="py-2 font-medium">{i + 1}</td>
                  <td className="py-2">
                    {number} × {i + 1}
                  </td>
                  <td className="py-2 font-semibold text-blue-700">
                    {number * (i + 1)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ===== ส่วน PDF ===== */}
      <div className="mx-auto max-w-5xl bg-white rounded-3xl shadow-xl p-6">
        <h2 className="text-2xl font-bold text-blue-700 mb-4 text-center">
          เอกสารประกอบ (PDF)
        </h2>

        <div className="border-2 border-blue-200 rounded-2xl overflow-hidden">
          <iframe
            src="/n2.pdf"
            className="w-full h-[650px]"
          />
        </div>
      </div>

      <p className="text-center text-blue-700 mt-10 text-sm">
        © พื้นฐานการเขียนโปรแกรมด้วย Next.js
      </p>
    </div>
  );
}

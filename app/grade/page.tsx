"use client";
import { useState } from "react";
 
const gradeCalculator = (score: number): string => {
    let grade = "";
  if (score >= 80) grade = "A";
  if (score >= 75) grade = "B+";
  if (score >= 70) grade = "B";
  if (score >= 65) grade = "C+";
  if (score >= 60) grade = "C";
  if (score >= 55) grade = "D+";
    if (score >= 50) {
      grade = "D";
  } else grade = "F";
  return grade;
};
 
export default function page() {
  const [scoreMid, setScoreMid] = useState<number>(0);
  const [scoreFinal, setScoreFinal] = useState<number>(0);
  const [grade, setGrade] = useState<string>("");
  const handleGrade = () => {
    const totalScore = scoreMid + scoreFinal;
    const grade = gradeCalculator(totalScore);
    setGrade(grade);
  };
  return (
    <div className="min-h-screen flex flex-col justify-center px-5 bg-gray-200">
      <div className="my-6 bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-blue-500 text-2xl font-bold">คำนวณเกรด</h1>
        <div className="my-2 w-full
">
          <label
            htmlFor="income"
            className="block mb-2 text-xl font-medium text-gray-900 dark:text-white"
          >
            กรอกคะแนนกลางภาคของคุณ:
          </label>
          <input
            type="number"
            max={60}
            min={0}
            value={scoreMid}
            onChange={(e) => setScoreMid(parseFloat(e.target.value))}
            className="bg-gray-50 w-full py-1 px-2 border rounded-md"
          />
          <label
            htmlFor="income"
            className="block mb-2 text-xl font-medium text-gray-900 dark:text-white"
          >
            กรอกคะแนนปลายภาคของคุณ:
          </label>
          <input
            type="number"
            max={40}
            min={0}
            value={scoreFinal}
            onChange={(e) => setScoreFinal(parseFloat(e.target.value))}
            className="bg-gray-50 w-full py-1 px-2 border rounded-md"
          />
        </div>
        <button
          onClick={handleGrade}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-4 rounded w-full
          "
        >
          คำนวณเกรด
        </button>
 
        <h1 className="text-red-500 text-2xl font-bold mt-2">
          คะแนนรวม: {scoreMid + scoreFinal}
        </h1>
        <h1 className="text-red-500 text-2xl font-bold mt-2">
          เกรดที่ได้: {grade || "-"}
        </h1>
      </div>
    </div>
  );
}
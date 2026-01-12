import React from "react";
import Link from "next/link";
 
export default function Navbar() {
  return (
    <div>
      <nav className="bg-white shadow flex justify-between items-center p-4">
              <div className="topic">
                  <Link href="/">next.js</Link>
              </div>
        <div className="flex gap-4">
          <Link href="/tax">คำนวณภาษี</Link>
          <Link href="/grade">คำนวณเกรด</Link>
          <Link href="/bmi">คำนวณBMI</Link>
          <Link href="/test">ทดสอบ</Link>
          <Link href="Multiplication">แม่สูตรคูณ</Link>
        </div>
      </nav>
    </div>
  );
}
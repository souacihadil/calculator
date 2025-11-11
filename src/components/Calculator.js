import React, { useState } from 'react';
import Display from './Display';
import ButtonPanel from './ButtonPanel';
import './Calculator.css';

export default function Calculator() {
  const [input, setInput] = useState("");   // النص اللي يكتبه المستخدم

  const handleButton = (btn) => {
    if (btn === "C") {
      setInput(""); // مسح الكل
    } else if (btn === "DEL") {
      setInput(input.slice(0, -1)); // حذف آخر عنصر
    } else if (btn === "=") {
      try {
        // eval خطر في المشاريع الحقيقية، لكن مناسب لمبتدئين وتجربة
        const result = eval(input);
        setInput(result.toString());
      } catch {
        setInput("Error");
      }
    } else {
      setInput(input + btn); // إضافة الأرقام/العمليات
    }
  };

  return (
    <div className="calculator">
      <Display value={input || "0"} />
      <ButtonPanel onButtonClick={handleButton} />
    </div>
  );
}

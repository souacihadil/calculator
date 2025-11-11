import React from 'react';
import Button from './Button';

// شبكة أزرار بسيطة؛ كل ضغطة ترسل قيمة للـ parent عبر onButtonClick
export default function ButtonPanel({ onButtonClick }) {
  const rows = [
    ['C','DEL','/','*'],
    ['7','8','9','-'],
    ['4','5','6','+'],
    ['1','2','3','='],
    ['0','.']
  ];

  return (
    <div className="button-panel">
      {rows.flat().map((btn, idx) => {
        const cls =
          btn === '0' ? 'zero' :
          btn === '=' ? 'equal' :
          /[/*\-+]/.test(btn) ? 'operator' :
          btn === 'C' || btn === 'DEL' ? 'control' : '';

        return (
          <Button key={idx} className={cls} onClick={() => onButtonClick(btn)}>
            {btn}
          </Button>
        );
      })}
    </div>
  );
}

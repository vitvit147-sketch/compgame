// src/components/common/HighlightText.jsx - Выделение ключевых слов в тексте по разметке *слово*
import React from 'react';

export default function HighlightText({ text, highlightClass = 'text-white font-extrabold' }) {
  if (!text) return null;
  const parts = String(text).split(/(\*[^*]+\*)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
          return (
            <strong key={idx} className={highlightClass}>
              {part.slice(1, -1)}
            </strong>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}

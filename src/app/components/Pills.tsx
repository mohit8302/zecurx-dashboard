"use client";

import { useState } from "react";

export default function Pills({ options, onChange }: { options: string[]; onChange?: (v: string) => void; }) {
  const [active, setActive] = useState(options[0]);
  
  return (
    <div className="nav-pills">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => { 
            setActive(option); 
            onChange?.(option); 
          }}
          className={`nav-pill ${active === option ? 'active' : ''}`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}



import { useEffect, useState } from "react";

export default function Entrance({ onFinish }) {
  const [exit, setExit] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setExit(true);
      const endTimer = setTimeout(() => {
        onFinish?.();
      }, 400);

      return () => clearTimeout(endTimer);
    }, 1500); 

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className={`entrance ${exit ? "exit" : ""}`}>
      <div className={`entrance-ball ${exit ? "ball-exit" : ""}`}>
        <svg width="80" height="80" viewBox="0 0 100 100" className="tennis-ball">
          <circle cx="50" cy="50" r="45" fill="#CCFF00" stroke="#333" strokeWidth="4"/>
          <path d="M 23 15 Q 50 50 23 85" stroke="#333" strokeWidth="4" fill="none"/>
          <path d="M 77 15 Q 50 50 77 85" stroke="#333" strokeWidth="4" fill="none"/>
        </svg>
      </div>
    </div>
  );
}
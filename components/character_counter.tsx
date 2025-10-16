"use client";
import { useEffect, useState } from "react";

interface CharacterCounterProps {
  text: string;
  maxLength: number;
}

export default function CharacterCounter({
  text,
  maxLength,
}: CharacterCounterProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress((text.length / maxLength) * 100);
  }, [text, maxLength]);

  const circumference = 2 * Math.PI * 15;
  const strokeDashoffset = circumference - (progress / 100) * circumference;
  const warningLength = maxLength - 20;
  const currentLength = maxLength - text.length;

  return (
    <div className={`relative w-10 h-10 ${text.length == 0 && "hidden"}`}>
      <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 36 36">
        <circle
          className="text-[#2F3336]"
          strokeWidth="2"
          stroke="currentColor"
          fill="transparent"
          r="12"
          cx="50%"
          cy="50%"
        />
        <circle
          className={`${text.length == maxLength && "!text-red-500"} ${warningLength <= text.length ? "text-yellow-400" : "text-blue"}`}
          strokeWidth="3"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r="12"
          cx="50%"
          cy="50%"
          style={{ transform: "rotate(-90deg)", transformOrigin: "center" }}
        />
      </svg>
      <span className={`secondary-text absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xs ${text.length == maxLength && "!text-red-500"}`}>
        {warningLength <= text.length ?  currentLength : ""}
      </span>
    </div>
  );
}
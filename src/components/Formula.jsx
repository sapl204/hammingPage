"use client"
import { useEffect, useState } from "react";
import { Skeleton } from "@heroui/react";
import { MathJax } from "better-react-mathjax";

// Muestra un skeleton mientras MathJax descarga y dibuja las fórmulas.
export default function Formula({ content }){
  const [ready, setReady] = useState(false);

  // Si MathJax no responde (por ejemplo, sin internet), se muestra el texto igual.
  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 8000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-44">
      {!ready && (
        <div className="absolute inset-0 space-y-3" role="status" aria-label="Loading explanation">
          <Skeleton className="h-4 w-full rounded-full"/>
          <Skeleton className="h-4 w-11/12 rounded-full"/>
          <Skeleton className="h-4 w-3/5 rounded-full"/>
          <Skeleton className="h-24 w-full rounded-xl"/>
        </div>
      )}
      <div className={`overflow-x-auto ${ready ? "" : "invisible"}`}>
        <MathJax onTypeset={() => setReady(true)}>{content}</MathJax>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Carrega a biblioteca em um chunk separado, fora do caminho crítico da página.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confetti() {
  const [size, setSize] = useState(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Ao terminar a animação, o efeito é limpo e o listener de resize removido.
    if (done) return;

    // Sem animação: `size` continua null e o componente não renderiza nada.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    function updateSize() {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    }

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, [done]);

  if (done || !size) return null;

  return (
    <ReactConfetti
      width={size.width}
      height={size.height}
      numberOfPieces={400}
      recycle={false}
      onConfettiComplete={() => setDone(true)}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}

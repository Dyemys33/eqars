import { useEffect, useRef } from "react";

export function InteractiveBackground() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      el.style.background = `radial-gradient(circle 600px at ${x}% ${y}%, color-mix(in oklch, var(--accent) 35%, transparent), transparent 60%), var(--grad-hero)`;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <>
      <div ref={ref} className="aurora" />
      <div className="noise" />
    </>
  );
}

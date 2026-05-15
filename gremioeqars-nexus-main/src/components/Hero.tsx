import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import logo from "@/assets/logo-vdr.jpg";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 25]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.7]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[100svh] flex items-center px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ opacity }}
        >
          <span className="inline-block text-xs uppercase tracking-[0.4em] text-accent font-semibold glass px-4 py-1.5 rounded-full">
            Grêmio Estudantil · EQARS
          </span>
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mt-6 leading-[0.95] text-gradient">
            Voz que<br/>resiste.
          </h1>
          <p className="text-lg text-muted-foreground mt-6 max-w-md">
            Um grêmio de punho fechado e mente aberta. Construímos a escola que queremos —
            com transparência, ação e a sua participação.
          </p>
          <div className="flex gap-3 mt-8 flex-wrap">
            <a href="#mudancas" className="btn-primary">Ver mudanças</a>
            <a href="#sugestoes" className="glass px-6 py-3 rounded-full font-semibold hover:scale-105 transition">
              Enviar sugestão
            </a>
          </div>
        </motion.div>

        <motion.div
          style={{ y, rotate, scale }}
          className="relative flex items-center justify-center tilt"
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border border-accent/30 border-dashed"
          />
          <motion.div
            animate={{ rotate: [360, 0] }}
            transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
            className="absolute inset-8 rounded-full border border-primary/20"
          />
          <motion.img
            src={logo}
            alt="Logo VDR — Grêmio Estudantil EQARS"
            className="relative w-72 h-72 md:w-96 md:h-96 rounded-full object-cover shadow-2xl"
            style={{ boxShadow: "var(--shadow-elev)" }}
            whileHover={{ scale: 1.05, rotate: 5 }}
            transition={{ type: "spring", stiffness: 200 }}
          />
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-muted-foreground"
      >
        Role ↓
      </motion.div>
    </section>
  );
}

import { motion } from "motion/react";
import { Vote, Users, Megaphone, Heart } from "lucide-react";

const pilares = [
  { icon: Vote, titulo: "Democracia", desc: "Decisões coletivas, votações transparentes e prestação de contas." },
  { icon: Users, titulo: "Representação", desc: "Cada turma, cada voz. Pontes entre estudantes e direção." },
  { icon: Megaphone, titulo: "Ação", desc: "Eventos, campanhas e mobilizações que movem o EQARS." },
  { icon: Heart, titulo: "Comunidade", desc: "Acolhimento, diversidade e cuidado com cada estudante." },
];

export function Sobre() {
  return (
    <section id="sobre" className="relative py-28 px-6 max-w-7xl mx-auto">
      <div className="max-w-2xl mb-16">
        <span className="text-xs uppercase tracking-[0.3em] text-accent font-semibold">01 — Sobre</span>
        <h2 className="text-5xl md:text-6xl font-bold text-gradient mt-2">
          Quem somos.
        </h2>
        <p className="text-muted-foreground mt-4 text-lg">
          Somos estudantes do EQARS organizando o que importa: uma escola mais justa,
          participativa e viva. O punho do nosso símbolo não é violência — é união.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {pilares.map((p, i) => (
          <motion.div
            key={p.titulo}
            initial={{ opacity: 0, y: 30, rotateY: -15 }}
            whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -8, rotateX: 5 }}
            className="glass rounded-2xl p-6 tilt"
          >
            <div className="h-11 w-11 rounded-xl bg-accent/15 flex items-center justify-center mb-4">
              <p.icon className="h-5 w-5 text-accent" />
            </div>
            <h3 className="font-bold text-lg">{p.titulo}</h3>
            <p className="text-sm text-muted-foreground mt-1.5">{p.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

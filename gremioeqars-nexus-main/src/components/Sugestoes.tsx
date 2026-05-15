import { useEffect, useState } from "react";
import { supabase, type Sugestao } from "@/lib/supabase";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useAdmin } from "@/lib/useAdmin";
import { Plus, Trash2, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";

export function Sugestoes() {
  const { isAdmin } = useAdmin();
  const [items, setItems] = useState<Sugestao[]>([]);
  const [open, setOpen] = useState(false);
  const [nome, setNome] = useState("");
  const [texto, setTexto] = useState("");
  const [imagem, setImagem] = useState("");

  const load = async () => {
    const { data, error } = await supabase
      .from("sugestoes")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) { console.error(error); return; }
    setItems((data ?? []) as Sugestao[]);
  };

  useEffect(() => { load(); }, []);

  const enviar = async () => {
    if (!nome.trim() || !texto.trim()) { toast.error("Preencha nome e sugestão"); return; }
    const { error } = await supabase.from("sugestoes").insert({
      nome, texto, imagem_url: imagem || null,
    });
    if (error) { toast.error(error.message); return; }
    toast.success("Sugestão enviada — obrigada!");
    setNome(""); setTexto(""); setImagem(""); setOpen(false);
    load();
  };

  const remover = async (id: string) => {
    const { error } = await supabase.from("sugestoes").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    load();
  };

  return (
    <section id="sugestoes" className="relative py-28 px-6 max-w-7xl mx-auto">
      <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
        <div>
          <span className="text-xs uppercase tracking-[0.3em] text-accent font-semibold">03 — Sua voz</span>
          <h2 className="text-5xl md:text-6xl font-bold text-gradient mt-2">Sugestões</h2>
          <p className="text-muted-foreground mt-3 max-w-xl">O grêmio é seu. Compartilhe ideias, críticas e propostas.</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button variant="secondary" className="rounded-full"><Plus className="h-4 w-4 mr-1" /> Enviar sugestão</Button>
          </DialogTrigger>
          <DialogContent className="glass">
            <DialogHeader><DialogTitle>Nova sugestão</DialogTitle></DialogHeader>
            <div className="space-y-3">
              <Input placeholder="Seu nome completo" value={nome} onChange={(e) => setNome(e.target.value)} />
              <Textarea placeholder="Sua sugestão" rows={4} value={texto} onChange={(e) => setTexto(e.target.value)} />
              <Input placeholder="URL da imagem (opcional)" value={imagem} onChange={(e) => setImagem(e.target.value)} />
              <Button onClick={enviar} className="w-full">Enviar</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {items.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center text-muted-foreground">
          <Sparkles className="h-8 w-8 mx-auto mb-3 opacity-50" />
          Seja a primeira pessoa a deixar uma sugestão.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {items.map((s, i) => (
            <motion.article
              key={s.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass rounded-2xl p-6 flex gap-4"
            >
              {s.imagem_url && (
                <img src={s.imagem_url} alt="" className="h-20 w-20 rounded-xl object-cover flex-shrink-0" loading="lazy" />
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-semibold truncate">{s.nome}</h4>
                  {isAdmin && (
                    <button onClick={() => remover(s.id)} className="text-muted-foreground hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mt-1 whitespace-pre-wrap">{s.texto}</p>
                <span className="text-xs text-muted-foreground/70 mt-2 block">
                  {new Date(s.created_at).toLocaleDateString("pt-BR")}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </section>
  );
}

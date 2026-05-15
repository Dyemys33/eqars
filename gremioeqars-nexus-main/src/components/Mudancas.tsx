import { useEffect, useState } from "react";
import { supabase, type Mudanca } from "@/lib/supabase";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useAdmin } from "@/lib/useAdmin";
import { Plus, Trash2, Megaphone } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";

export function Mudancas() {
  const { isAdmin } = useAdmin();
  const [items, setItems] = useState<Mudanca[]>([]);
  const [open, setOpen] = useState(false);
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [imagem, setImagem] = useState("");

  const load = async () => {
    const { data, error } = await supabase
      .from("mudancas")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) {
      console.error(error);
      return;
    }
    setItems((data ?? []) as Mudanca[]);
  };

  useEffect(() => { load(); }, []);

  const publicar = async () => {
    if (!titulo.trim() || !descricao.trim()) {
      toast.error("Preencha título e descrição");
      return;
    }
    const { error } = await supabase.from("mudancas").insert({
      titulo, descricao, imagem_url: imagem || null,
    });
    if (error) { toast.error(error.message); return; }
    toast.success("Mudança publicada");
    setTitulo(""); setDescricao(""); setImagem(""); setOpen(false);
    load();
  };

  const remover = async (id: string) => {
    const { error } = await supabase.from("mudancas").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    toast.success("Removido");
    load();
  };

  return (
    <section id="mudancas" className="relative py-28 px-6 max-w-7xl mx-auto">
      <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
        <div>
          <span className="text-xs uppercase tracking-[0.3em] text-accent font-semibold">02 — Diário</span>
          <h2 className="text-5xl md:text-6xl font-bold text-gradient mt-2">Mudanças & Conquistas</h2>
          <p className="text-muted-foreground mt-3 max-w-xl">O que o grêmio realizou pelo EQARS. Atualizado pela presidência.</p>
        </div>
        {isAdmin && (
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="rounded-full"><Plus className="h-4 w-4 mr-1" /> Publicar</Button>
            </DialogTrigger>
            <DialogContent className="glass">
              <DialogHeader><DialogTitle>Nova mudança</DialogTitle></DialogHeader>
              <div className="space-y-3">
                <Input placeholder="Título" value={titulo} onChange={(e) => setTitulo(e.target.value)} />
                <Textarea placeholder="Descrição" rows={4} value={descricao} onChange={(e) => setDescricao(e.target.value)} />
                <Input placeholder="URL da imagem (opcional)" value={imagem} onChange={(e) => setImagem(e.target.value)} />
                <Button onClick={publicar} className="w-full">Publicar</Button>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {items.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center text-muted-foreground">
          <Megaphone className="h-8 w-8 mx-auto mb-3 opacity-50" />
          Em breve, novidades do grêmio aparecerão aqui.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((m, i) => (
            <motion.article
              key={m.id}
              initial={{ opacity: 0, y: 40, rotateX: -10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              whileHover={{ y: -6, rotateY: 3 }}
              className="glass rounded-2xl overflow-hidden tilt"
            >
              {m.imagem_url && (
                <img src={m.imagem_url} alt={m.titulo} className="w-full h-48 object-cover" loading="lazy" />
              )}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{m.titulo}</h3>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">{m.descricao}</p>
                <div className="flex items-center justify-between mt-4 text-xs text-muted-foreground">
                  <span>{new Date(m.created_at).toLocaleDateString("pt-BR")}</span>
                  {isAdmin && (
                    <button onClick={() => remover(m.id)} className="hover:text-destructive transition">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </section>
  );
}

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Lock, LogOut } from "lucide-react";
import { useAdmin } from "@/lib/useAdmin";
import { toast } from "sonner";

export function AdminGate({ onChange }: { onChange?: () => void }) {
  const { isAdmin, login, logout } = useAdmin();
  const [open, setOpen] = useState(false);
  const [u, setU] = useState("");
  const [p, setP] = useState("");

  if (isAdmin) {
    return (
      <button
        onClick={() => {
          logout();
          onChange?.();
          toast.success("Sessão encerrada");
        }}
        className="glass rounded-full p-2.5 hover:scale-110 transition"
        aria-label="Sair do admin"
      >
        <LogOut className="h-4 w-4 text-accent" />
      </button>
    );
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          aria-label="Acesso restrito"
          className="opacity-30 hover:opacity-100 transition rounded-full p-2"
          title="·"
        >
          <Lock className="h-3 w-3" />
        </button>
      </DialogTrigger>
      <DialogContent className="glass">
        <DialogHeader>
          <DialogTitle className="font-display">Acesso restrito</DialogTitle>
        </DialogHeader>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (login(u, p)) {
              toast.success("Bem-vinda, presidente.");
              setOpen(false);
              setU(""); setP("");
              onChange?.();
            } else {
              toast.error("Credenciais inválidas");
            }
          }}
          className="space-y-3"
        >
          <Input placeholder="usuário" value={u} onChange={(e) => setU(e.target.value)} />
          <Input type="password" placeholder="senha" value={p} onChange={(e) => setP(e.target.value)} />
          <Button type="submit" className="w-full">Entrar</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

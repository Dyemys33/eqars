import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://xdtynedbxrlvycthiafo.supabase.co";
const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_LSj-zo_5oXA5MQjEE33Euw_fJOZnzoD";

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: { persistSession: false },
});

export type Mudanca = {
  id: string;
  titulo: string;
  descricao: string;
  imagem_url: string | null;
  created_at: string;
};

export type Sugestao = {
  id: string;
  nome: string;
  texto: string;
  imagem_url: string | null;
  created_at: string;
};

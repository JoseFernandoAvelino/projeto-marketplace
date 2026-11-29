export interface Loja {
  id: number;
  nome: string;
  telefone: string;
  total_produtos: number;
  foto_url: string;
  criado_em: string;
}

export interface Vendedor {
  id: number;
  nome: string;
  tipo: "cliente" | "loja";
  telefone: string | null;
  whatsapp: boolean;
  foto_url: string;
  verificado: boolean;
  criado_em: string;
}

export function mesDeCadastro(data: string) {
  const [ano, mes] = data.split("-");
  return `${mes}/${ano}`;
}

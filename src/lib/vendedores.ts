export interface Loja {
  id: number;
  nome: string;
  telefone: string;
  total_produtos: number;
  criado_em: string;
}

export interface Vendedor {
  id: number;
  nome: string;
  tipo: "cliente" | "loja";
  telefone: string | null;
  criado_em: string;
}

export function mesDeCadastro(data: string) {
  const [ano, mes] = data.split("-");
  return `${mes}/${ano}`;
}

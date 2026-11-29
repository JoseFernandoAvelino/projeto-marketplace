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

export function formatarTelefone(telefone: string) {
  return telefone.replace(/^(\d{2})(\d{4,5})(\d{4})$/, "($1) $2-$3");
}

export function mesDeCadastro(data: string) {
  const [ano, mes] = data.split("-");
  return `${mes}/${ano}`;
}

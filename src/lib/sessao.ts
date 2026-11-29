export interface Usuario {
  id: number;
  nome: string;
  email: string;
  tipo?: "cliente" | "loja";
  telefone?: string | null;
}

let usuarioLogado: Usuario | null = null;

export function entrar(usuario: Usuario) {
  usuarioLogado = usuario;
}

export function sair() {
  usuarioLogado = null;
}

export function usuarioAtual() {
  return usuarioLogado;
}

export function idDoVisitante() {
  return usuarioLogado?.id ?? 0;
}
import { useSyncExternalStore } from "react";

export interface Usuario {
  id: number;
  nome: string;
  email: string;
  tipo?: "cliente" | "loja";
  telefone?: string | null;
  whatsapp?: boolean;
  cidade?: string;
  estado?: string;
  foto_url?: string;
  verificado?: boolean;
}

let usuarioLogado: Usuario | null = null;
const ouvintes = new Set<() => void>();

function definir(usuario: Usuario | null) {
  usuarioLogado = usuario;
  ouvintes.forEach((avisar) => avisar());
}

function inscrever(ouvinte: () => void) {
  ouvintes.add(ouvinte);
  return () => {
    ouvintes.delete(ouvinte);
  };
}

export function entrar(usuario: Usuario) {
  definir(usuario);
}

export function atualizarUsuario(dados: Partial<Usuario>) {
  if (usuarioLogado) definir({ ...usuarioLogado, ...dados });
}

export function sair() {
  definir(null);
}

export function usuarioAtual() {
  return usuarioLogado;
}

export function useUsuario() {
  return useSyncExternalStore(inscrever, usuarioAtual, usuarioAtual);
}

export function idDoVisitante() {
  return usuarioLogado?.id ?? 0;
}

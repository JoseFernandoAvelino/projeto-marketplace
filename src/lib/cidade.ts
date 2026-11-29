import { useSyncExternalStore } from "react";

let selecionada = "";
const ouvintes = new Set<() => void>();

export function escolherCidade(cidade: string) {
  selecionada = cidade;
  ouvintes.forEach((avisar) => avisar());
}

function assinar(avisar: () => void) {
  ouvintes.add(avisar);
  return () => {
    ouvintes.delete(avisar);
  };
}

function lerCidade() {
  return selecionada;
}

export function useCidade() {
  return useSyncExternalStore(assinar, lerCidade, lerCidade);
}

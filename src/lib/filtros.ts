import { formatarPreco } from "./produtos";

export interface Filtros {
  precoMinimo: number | null;
  precoMaximo: number | null;
  condicoes: string[];
  fazEntrega: boolean;
  aceitaTroca: boolean;
}

export const SEM_FILTROS: Filtros = {
  precoMinimo: null,
  precoMaximo: null,
  condicoes: [],
  fazEntrega: false,
  aceitaTroca: false,
};

export function temFiltro(filtros: Filtros) {
  return (
    filtros.precoMinimo !== null ||
    filtros.precoMaximo !== null ||
    filtros.condicoes.length > 0 ||
    filtros.fazEntrega ||
    filtros.aceitaTroca
  );
}

export function adicionarFiltros(consulta: URLSearchParams, filtros: Filtros) {
  if (filtros.precoMinimo !== null) {
    consulta.append("preco_minimo", String(filtros.precoMinimo));
  }
  if (filtros.precoMaximo !== null) {
    consulta.append("preco_maximo", String(filtros.precoMaximo));
  }
  filtros.condicoes.forEach((condicao) =>
    consulta.append("condicao", condicao),
  );
  if (filtros.fazEntrega) consulta.append("faz_entrega", "true");
  if (filtros.aceitaTroca) consulta.append("aceita_troca", "true");
}

export function rotuloDoPreco({ precoMinimo, precoMaximo }: Filtros) {
  if (precoMinimo !== null && precoMaximo !== null) {
    return `${formatarPreco(precoMinimo)} a ${formatarPreco(precoMaximo)}`;
  }
  if (precoMinimo !== null) return `A partir de ${formatarPreco(precoMinimo)}`;
  if (precoMaximo !== null) return `Até ${formatarPreco(precoMaximo)}`;
  return "Preço";
}

export function rotuloDaCondicao({ condicoes }: Filtros) {
  if (condicoes.length === 0) return "Condição";
  if (condicoes.length === 1) return condicoes[0];
  return `Condição (${condicoes.length})`;
}

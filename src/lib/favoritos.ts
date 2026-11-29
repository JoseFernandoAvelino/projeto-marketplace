import { router } from "expo-router";
import { useSyncExternalStore } from "react";
import { Alert } from "react-native";
import { api } from "./api";
import { Produto } from "./produtos";
import { usuarioAtual } from "./sessao";

const alteracoes = new Map<string, boolean>();
const enviando = new Set<string>();
const ouvintes = new Set<() => void>();

function definir(chave: string, favoritado: boolean) {
  alteracoes.set(chave, favoritado);
  ouvintes.forEach((avisar) => avisar());
}

function assinar(avisar: () => void) {
  ouvintes.add(avisar);
  return () => {
    ouvintes.delete(avisar);
  };
}

export function useFavorito(produto: Produto) {
  const usuario = usuarioAtual();
  const chave = `${usuario?.id}:${produto.id}`;
  const lerAlteracao = () => alteracoes.get(chave);
  const alterado = useSyncExternalStore(assinar, lerAlteracao, lerAlteracao);
  const favoritado = alterado ?? produto.favoritado;
  const total =
    produto.total_favoritos +
    Number(favoritado) -
    Number(produto.favoritado);

  async function alternar() {
    if (!usuario) return router.replace("/");
    if (enviando.has(chave)) return;

    const novo = !favoritado;
    enviando.add(chave);
    definir(chave, novo);
    try {
      if (novo) {
        await api(`/produtos/${produto.id}/favorito`, {
          metodo: "POST",
          corpo: { usuario_id: usuario.id },
        });
      } else {
        await api(
          `/produtos/${produto.id}/favorito?usuario_id=${usuario.id}`,
          { metodo: "DELETE" },
        );
      }
    } catch (e) {
      definir(chave, !novo);
      Alert.alert(
        "Erro",
        e instanceof Error ? e.message : "Não foi possível favoritar.",
      );
    } finally {
      enviando.delete(chave);
    }
  }

  return { favoritado, total, alternar };
}

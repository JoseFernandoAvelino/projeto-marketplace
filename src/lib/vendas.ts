import { Alert } from "react-native";
import { api } from "./api";
import { Produto } from "./produtos";

export function alternarVenda(
  produto: Produto,
  usuarioId: number,
  aoConcluir: (vendido: boolean) => void,
) {
  const vender = !produto.vendido;

  async function enviar() {
    try {
      await api(
        `/produtos/${produto.id}/${vender ? "vender" : "disponibilizar"}`,
        { metodo: "POST", corpo: { usuario_id: usuarioId } },
      );
      aoConcluir(vender);
    } catch (e) {
      Alert.alert(
        "Erro",
        e instanceof Error ? e.message : "Não foi possível alterar o anúncio.",
      );
    }
  }

  if (!vender) return enviar();

  const situacao = produto.tem_estoque ? "esgotado" : "vendido";
  Alert.alert(
    `Marcar como ${situacao}`,
    `Tem certeza que deseja marcar este produto como ${situacao}? Ele sairá das buscas e da página inicial.`,
    [
      { text: "Cancelar", style: "cancel" },
      { text: "Confirmar", onPress: enviar },
    ],
  );
}

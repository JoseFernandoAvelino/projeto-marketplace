import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CabecalhoTela } from "../components/CabecalhoTela";
import { ListaProdutos } from "../components/ListaProdutos";
import { api } from "../lib/api";
import { Produto } from "../lib/produtos";
import { usuarioAtual } from "../lib/sessao";

export default function Favoritos() {
  const usuario = usuarioAtual();
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  async function carregar() {
    if (!usuario) {
      setErro("Faça login para ver os seus favoritos.");
      return setCarregando(false);
    }
    setCarregando(true);
    setErro("");
    try {
      setProdutos(await api<Produto[]>(`/usuarios/${usuario.id}/favoritos`));
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Erro ao carregar os favoritos.");
    } finally {
      setCarregando(false);
    }
  }

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [usuario?.id]),
  );

  return (
    <SafeAreaView className="flex-1 bg-[#F7F8FC]" edges={["top"]}>
      <CabecalhoTela titulo="Favoritos" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
      >
        <ListaProdutos
          produtos={produtos}
          carregando={carregando}
          erro={erro}
          onTentarDeNovo={carregar}
          vazioTitulo="Nenhum favorito"
          vazioTexto="Toque no coração de um produto para guardá-lo aqui."
        />
      </ScrollView>
    </SafeAreaView>
  );
}

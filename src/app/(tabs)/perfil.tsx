import { MaterialIcons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AnuncioPerfilCard } from "../../components/AnuncioPerfilCard";
import { Avatar } from "../../components/Avatar";
import { Botao } from "../../components/Botao";
import { FotoDePerfil } from "../../components/FotoDePerfil";
import { SeloVerificado } from "../../components/SeloVerificado";
import { api } from "../../lib/api";
import { Produto } from "../../lib/produtos";
import { useUsuario } from "../../lib/sessao";
import { alternarVenda } from "../../lib/vendas";

type Aba = "ativos" | "vendidos" | "pausados";

const ABAS: { id: Aba; titulo: string; vazio: string }[] = [
  { id: "ativos", titulo: "Ativos", vazio: "Nenhum anúncio ativo no momento." },
  {
    id: "vendidos",
    titulo: "Vendidos",
    vazio: "Nenhum anúncio vendido ou esgotado.",
  },
  { id: "pausados", titulo: "Pausados", vazio: "Nenhum anúncio pausado." },
];

export default function Perfil() {
  const usuario = useUsuario();
  const ehLoja = usuario?.tipo === "loja";
  const [anuncios, setAnuncios] = useState<Produto[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [aba, setAba] = useState<Aba>("ativos");
  const [alterandoId, setAlterandoId] = useState<number | null>(null);
  const porAba: Record<Aba, Produto[]> = {
    ativos: anuncios.filter((a) => !a.pausado && !a.vendido),
    vendidos: anuncios.filter((a) => a.vendido),
    pausados: anuncios.filter((a) => a.pausado && !a.vendido),
  };
  const anunciosDaAba = porAba[aba];

  useFocusEffect(
    useCallback(() => {
      if (!usuario) return;
      setCarregando(true);
      api<Produto[]>(`/usuarios/${usuario.id}/anuncios`)
        .then(setAnuncios)
        .catch(() => setAnuncios([]))
        .finally(() => setCarregando(false));
    }, [usuario?.id]),
  );

  async function alternarPausa(anuncio: Produto) {
    if (!usuario) return;
    const pausar = !anuncio.pausado;
    setAlterandoId(anuncio.id);
    try {
      await api(`/produtos/${anuncio.id}/${pausar ? "pausar" : "reativar"}`, {
        metodo: "POST",
        corpo: { usuario_id: usuario.id },
      });
      setAnuncios((prev) =>
        prev.map((p) => (p.id === anuncio.id ? { ...p, pausado: pausar } : p)),
      );
      Alert.alert(
        pausar ? "Anúncio pausado" : "Anúncio reativado",
        pausar
          ? "Ele não aparece para os outros usuários até você reativar."
          : "Ele voltou a aparecer para os outros usuários.",
      );
    } catch (e) {
      Alert.alert(
        "Erro",
        e instanceof Error ? e.message : "Não foi possível alterar o anúncio.",
      );
    } finally {
      setAlterandoId(null);
    }
  }

  function confirmarPausa(anuncio: Produto) {
    Alert.alert(
      "Pausar Anúncio",
      "Tem certeza que deseja pausar este anúncio? Ele deixará de aparecer para os outros usuários.",
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Pausar", onPress: () => alternarPausa(anuncio) },
      ],
    );
  }

  function mudarVenda(anuncio: Produto) {
    if (!usuario) return;
    alternarVenda(anuncio, usuario.id, (vendido) =>
      setAnuncios((prev) =>
        prev.map((p) =>
          p.id === anuncio.id ? { ...p, vendido, pausado: false } : p,
        ),
      ),
    );
  }

  function destacar(anuncio: Produto) {
    if (anuncio.pausado) {
      return Alert.alert(
        "Anúncio pausado",
        "Reative o anúncio antes de destacá-lo.",
      );
    }
    if (anuncio.destacado) {
      return Alert.alert(
        "Já está em destaque",
        "Este anúncio já aparece na aba Destacados.",
      );
    }
    router.push({
      pathname: "/destacar/[id]",
      params: { id: String(anuncio.id) },
    });
  }

  const confirmarExclusao = (id: number) => {
    Alert.alert(
      "Excluir Anúncio",
      "Tem certeza que deseja apagar este anúncio permanentemente?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: () => executarExclusao(id),
        },
      ],
    );
  };

  const executarExclusao = async (id: number) => {
    try {
      await api(`/produtos/${id}`, { metodo: "DELETE" });
      setAnuncios((prev) => prev.filter((p) => p.id !== id));
      Alert.alert("Sucesso", "O anúncio foi removido permanentemente.");
    } catch (error: any) {
      Alert.alert(
        "Erro",
        error.message || "Não foi possível excluir o anúncio.",
      );
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F7F8FC]" edges={["top"]}>
      <View className="flex-row justify-between items-center px-5 pt-2 pb-4 bg-[#F7F8FC]">
        <View className="flex-row items-center flex-1">
          <MaterialIcons name="storefront" size={28} color="#006D43" />
          <View className="ml-2 flex-1">
            <Text
              className="text-base font-black text-[#006D43]"
              numberOfLines={1}
            >
              App Marketplace
            </Text>
            <Text className="text-xs text-[#6D7A70] font-bold mt-0.5">
              Meu Perfil
            </Text>
          </View>
        </View>
        <View className="flex-row items-center pl-4">
          <TouchableOpacity
            className="w-9 h-9 rounded-full bg-[#E8EEF5] items-center justify-center mr-2"
            onPress={() => router.push("/favoritos")}
          >
            <MaterialIcons name="favorite" size={22} color="#006D43" />
          </TouchableOpacity>
          <TouchableOpacity
            className="w-9 h-9 rounded-full bg-[#E8EEF5] items-center justify-center overflow-hidden"
            onPress={() => router.push("/configuracoes")}
            accessibilityLabel="Configurações"
          >
            <MaterialIcons name="settings" size={24} color="#006D43" />
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View className="items-center mt-2 px-5">
          {usuario ? (
            <FotoDePerfil usuario={usuario} />
          ) : (
            <Avatar tamanho={96} />
          )}
          <Text className="text-xl font-black text-[#111] mt-3 text-center">
            {usuario?.nome ?? "Visitante"}
          </Text>
          {usuario?.verificado && (
            <View className="mt-2">
              <SeloVerificado ehLoja={ehLoja} />
            </View>
          )}
          <View className="flex-row items-center mt-2">
            <MaterialIcons name="calendar-today" size={10} color="#6D7A70" />
            <Text className="text-[11px] text-[#6D7A70] ml-1">
              {usuario?.email ?? "Faça login para ver seus anúncios"}
            </Text>
          </View>
        </View>
        <View className="px-5 mt-5">
          <Botao
            titulo="Criar novo anúncio"
            icone="add-circle-outline"
            onPress={() => router.push("/(tabs)/anunciar")}
            style={{ marginTop: 0 }}
          />
        </View>
        <View className="px-5 mt-8 mb-4">
          <View className="flex-row items-center mb-3">
            <Text className="text-lg font-bold text-[#111]">Meus Anúncios</Text>
            <View className="bg-[#E8EEF5] px-2 py-0.5 rounded-full ml-2">
              <Text className="text-[10px] font-bold text-[#0051D5]">
                {anuncios.length}
              </Text>
            </View>
          </View>
          <View className="flex-row bg-[#F2F5F9] rounded-full p-1 mb-4">
            {ABAS.map((opcao) => (
              <TouchableOpacity
                key={opcao.id}
                className={`flex-1 py-2 rounded-full items-center ${
                  aba === opcao.id ? "bg-white" : "bg-transparent"
                }`}
                onPress={() => setAba(opcao.id)}
              >
                <Text
                  className={`text-[11px] ${
                    aba === opcao.id
                      ? "font-bold text-[#111]"
                      : "text-[#6D7A70]"
                  }`}
                >
                  {opcao.titulo} ({porAba[opcao.id].length})
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          {carregando && usuario ? (
            <ActivityIndicator color="#006D43" style={{ marginVertical: 24 }} />
          ) : anunciosDaAba.length === 0 ? (
            <Text className="text-xs text-[#6D7A70] text-center my-6">
              {anuncios.length === 0
                ? "Você ainda não tem anúncios publicados."
                : ABAS.find((opcao) => opcao.id === aba)?.vazio}
            </Text>
          ) : (
            anunciosDaAba.map((anuncio) => (
              <AnuncioPerfilCard
                key={anuncio.id}
                produto={anuncio}
                ocupado={alterandoId === anuncio.id}
                onAlternarVenda={() => mudarVenda(anuncio)}
                onAlternarPausa={() =>
                  anuncio.pausado
                    ? alternarPausa(anuncio)
                    : confirmarPausa(anuncio)
                }
                onDestacar={() => destacar(anuncio)}
                onPress={() =>
                  router.push({
                    pathname: "/produto/[id]",
                    params: { id: String(anuncio.id) },
                  })
                }
                onEditar={() =>
                  router.push({
                    pathname: "/editar/[id]",
                    params: { id: String(anuncio.id) },
                  })
                }
                onExcluir={() => confirmarExclusao(anuncio.id)}
              />
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

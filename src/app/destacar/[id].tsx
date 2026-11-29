import { MaterialIcons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Botao } from "../../components/Botao";
import { CabecalhoTela } from "../../components/CabecalhoTela";
import { api } from "../../lib/api";
import { formatarPreco, Produto } from "../../lib/produtos";
import { usuarioAtual } from "../../lib/sessao";

interface Plano {
  valor: number;
  duracao: string;
}

const BENEFICIOS = [
  "Aparece na aba Destacados da página inicial",
  "Recebe o selo de destaque nas listas de produtos",
];

export default function DestacarAnuncio() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [produto, setProduto] = useState<Produto | null>(null);
  const [plano, setPlano] = useState<Plano | null>(null);
  const [erro, setErro] = useState("");
  const [pagando, setPagando] = useState(false);

  useEffect(() => {
    Promise.all([
      api<Produto>(`/produtos/${id}?usuario_id=${usuarioAtual()?.id ?? 0}`),
      api<Plano>("/destaques/plano"),
    ])
      .then(([dadosProduto, dadosPlano]) => {
        setProduto(dadosProduto);
        setPlano(dadosPlano);
      })
      .catch((e) =>
        setErro(e instanceof Error ? e.message : "Erro ao carregar o anúncio."),
      );
  }, [id]);

  async function pagar() {
    const usuario = usuarioAtual();
    if (!usuario) return router.replace("/");

    setPagando(true);
    setErro("");
    try {
      await api(`/produtos/${id}/destaque`, {
        metodo: "POST",
        corpo: { usuario_id: usuario.id },
      });
      Alert.alert(
        "Pagamento simulado aprovado",
        `Seu anúncio ficará em destaque por ${plano?.duracao}.`,
      );
      router.back();
    } catch (e) {
      setErro(
        e instanceof Error ? e.message : "Não foi possível destacar o anúncio.",
      );
      setPagando(false);
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-[#F7F8FC]">
      <CabecalhoTela titulo="Destacar Anúncio" />
      {!produto || !plano ? (
        <View className="flex-1 items-center justify-center px-8">
          {erro ? (
            <Text className="text-sm text-[#6D7A70] text-center">{erro}</Text>
          ) : (
            <ActivityIndicator size="large" color="#006D43" />
          )}
        </View>
      ) : (
        <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
          <View className="bg-white rounded-2xl p-4 shadow-sm elevation-1">
            <Text className="text-sm font-bold text-[#111]" numberOfLines={2}>
              {produto.titulo}
            </Text>
            <Text className="text-base font-black text-[#006D43] mt-1">
              {formatarPreco(produto.preco)}
            </Text>
          </View>
          <View className="items-center bg-[#FEF3C7] rounded-2xl p-6 mt-4">
            <MaterialIcons name="rocket-launch" size={40} color="#F59E0B" />
            <Text className="text-3xl font-black text-[#111] mt-3">
              {formatarPreco(plano.valor)}
            </Text>
            <Text className="text-xs font-bold text-[#B45309] mt-1">
              {plano.duracao} em destaque
            </Text>
          </View>
          <View className="bg-white rounded-2xl p-4 mt-4 shadow-sm elevation-1">
            {BENEFICIOS.map((beneficio) => (
              <View key={beneficio} className="flex-row items-center py-1.5">
                <MaterialIcons name="check-circle" size={16} color="#00995D" />
                <Text className="flex-1 text-xs text-[#111] ml-2">
                  {beneficio}
                </Text>
              </View>
            ))}
          </View>
          <View className="mt-4">
            {erro ? (
              <Text className="text-[#D32F2F] text-xs text-center mb-3 font-bold">
                {erro}
              </Text>
            ) : null}
            <Botao
              titulo={
                pagando
                  ? "Processando..."
                  : `Pagar ${formatarPreco(plano.valor)} e destacar`
              }
              icone="star"
              onPress={pagar}
              disabled={pagando}
            />
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

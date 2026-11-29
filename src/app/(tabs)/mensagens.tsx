import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CabecalhoAba } from "../../components/CabecalhoAba";
import { ConversaCard } from "../../components/ConversaCard";
import { useAtualizacaoPeriodica } from "../../lib/atualizacao";
import { Conversa, listarConversas, momentoNaLista } from "../../lib/chat";
import { usuarioAtual } from "../../lib/sessao";

type Filtro = "todas" | "comprando" | "vendendo";

const FILTROS: { id: Filtro; titulo: string }[] = [
  { id: "todas", titulo: "Todas" },
  { id: "comprando", titulo: "Comprando" },
  { id: "vendendo", titulo: "Vendendo" },
];

export default function Mensagens() {
  const usuario = usuarioAtual();
  const [conversas, setConversas] = useState<Conversa[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState<Filtro>("todas");

  const carregar = useCallback(async () => {
    if (!usuario) return setCarregando(false);
    try {
      setConversas(await listarConversas(usuario.id));
      setErro("");
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Erro ao carregar as conversas.");
    } finally {
      setCarregando(false);
    }
  }, [usuario]);

  useAtualizacaoPeriodica(carregar, 5000);

  const termo = busca.trim().toLowerCase();
  const visiveis = conversas.filter((conversa) => {
    const comprando = conversa.comprador_id === usuario?.id;
    if (filtro === "comprando" && !comprando) return false;
    if (filtro === "vendendo" && comprando) return false;
    return `${conversa.outro_nome} ${conversa.produto_titulo}`
      .toLowerCase()
      .includes(termo);
  });

  function resumo(conversa: Conversa) {
    const prefixo =
      conversa.ultima_mensagem_remetente_id === usuario?.id ? "Você: " : "";
    const conteudo =
      conversa.ultima_mensagem_tipo === "imagem"
        ? "📷 Foto"
        : conversa.ultima_mensagem;
    return `${prefixo}${conteudo}`;
  }

  return (
    <SafeAreaView className="flex-1 bg-[#F7F8FC]" edges={["top"]}>
      <View className="bg-white shadow-sm elevation-1 z-10">
        <CabecalhoAba titulo="Mensagens" />
        <View className="px-5 pb-4">
          <View className="flex-row items-center bg-[#F2F5F9] rounded-xl px-4 py-2.5">
            <MaterialIcons name="search" size={20} color="#6D7A70" />
            <TextInput
              className="flex-1 ml-2 text-sm text-[#111] p-0"
              placeholder="Buscar conversas..."
              placeholderTextColor="#A0AAB2"
              value={busca}
              onChangeText={setBusca}
            />
          </View>
        </View>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View className="flex-row px-5 py-4 gap-x-3">
          {FILTROS.map((opcao) => {
            const ativo = filtro === opcao.id;
            return (
              <TouchableOpacity
                key={opcao.id}
                className={`flex-1 py-2.5 rounded-full items-center border shadow-sm ${
                  ativo
                    ? "bg-[#111] border-[#111]"
                    : "bg-white border-[#E8EEF5]"
                }`}
                onPress={() => setFiltro(opcao.id)}
              >
                <Text
                  className={`text-xs font-bold ${ativo ? "text-white" : "text-[#6D7A70]"}`}
                >
                  {opcao.titulo}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
        {erro ? (
          <Text className="text-xs text-[#D32F2F] text-center px-8 mb-3">
            {erro}
          </Text>
        ) : null}
        <View className="bg-white rounded-t-3xl overflow-hidden mt-2 pt-2 shadow-sm elevation-1 min-h-[500px]">
          {carregando ? (
            <ActivityIndicator color="#006D43" style={{ marginTop: 40 }} />
          ) : visiveis.length === 0 ? (
            <View className="items-center px-8 mt-12">
              <MaterialIcons name="chat-bubble-outline" size={40} color="#A0AAB2" />
              <Text className="text-sm font-bold text-[#6D7A70] mt-2">
                Nenhuma conversa
              </Text>
              <Text className="text-xs text-[#A0AAB2] text-center mt-1">
                {conversas.length === 0
                  ? "Abra um anúncio e toque em Enviar Mensagem."
                  : "Nenhuma conversa corresponde ao filtro."}
              </Text>
            </View>
          ) : (
            visiveis.map((conversa) => (
              <ConversaCard
                key={conversa.id}
                nome={conversa.outro_nome}
                ehLoja={conversa.outro_eh_loja}
                fotoUrl={conversa.outro_foto}
                verificado={conversa.outro_verificado}
                produto={conversa.produto_titulo}
                ultimaMensagem={resumo(conversa)}
                tempo={momentoNaLista(conversa.ultima_mensagem_em!)}
                naoLidas={conversa.nao_lidas}
                onPress={() =>
                  router.push({
                    pathname: "/mensagem/[id]",
                    params: { id: String(conversa.id) },
                  })
                }
              />
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

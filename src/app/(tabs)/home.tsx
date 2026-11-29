import { MaterialIcons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BarraBusca } from "../../components/BarraBusca";
import { CabecalhoAba } from "../../components/CabecalhoAba";
import { FiltroCategoria } from "../../components/FiltroCategoria";
import { ListaProdutos } from "../../components/ListaProdutos";
import { LojaAvatar } from "../../components/LojaAvatar";
import { SeletorCidade } from "../../components/SeletorCidade";
import { api } from "../../lib/api";
import { useCidade } from "../../lib/cidade";
import { Produto } from "../../lib/produtos";
import { idDoVisitante } from "../../lib/sessao";
import { Loja } from "../../lib/vendedores";

export default function Home() {
  const [lojas, setLojas] = useState<Loja[]>([]);
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState<"todos" | "destacados" | "alta">(
    "todos",
  );
  const cidade = useCidade();
  const [escolhendoCidade, setEscolhendoCidade] = useState(false);
  const verDestacados = filtro === "destacados";
  const verAlta = filtro === "alta";
  const produtosVisiveis = verDestacados
    ? produtos.filter((produto) => produto.destacado)
    : produtos;

  async function carregarProdutos() {
    setCarregando(true);
    setErro("");
    try {
      const caminho = verAlta ? "/produtos/em-alta" : "/produtos";
      const filtroDeCidade = cidade
        ? `&cidade=${encodeURIComponent(cidade)}`
        : "";
      setProdutos(
        await api<Produto[]>(
          `${caminho}?usuario_id=${idDoVisitante()}${filtroDeCidade}`,
        ),
      );
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Erro ao carregar os produtos.");
    } finally {
      setCarregando(false);
    }
  }

  async function carregarLojas() {
    try {
      setLojas(await api<Loja[]>("/lojas"));
    } catch {
      setLojas([]);
    }
  }

  function carregarTudo() {
    carregarProdutos();
    carregarLojas();
  }

  useFocusEffect(
    useCallback(() => {
      carregarTudo();
    }, [cidade, verAlta]),
  );

  function pesquisar() {
    router.push({ pathname: "/(tabs)/explorar", params: { busca } });
  }

  return (
    <SafeAreaView className="flex-1 bg-[#F7F8FC]" edges={["top"]}>
      <CabecalhoAba titulo="Início" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View className="px-5 mb-5">
          <BarraBusca
            value={busca}
            onChangeText={setBusca}
            onSubmitEditing={pesquisar}
          />
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, gap: 12 }}
          className="mb-6"
        >
          <FiltroCategoria
            titulo="Todos"
            icone="grid-view"
            corPrincipal="#006D43"
            corFundo="bg-[#EAF3EE]"
            ativo={filtro === "todos"}
            onPress={() => setFiltro("todos")}
          />
          <FiltroCategoria
            titulo="Destacados"
            icone="star"
            corPrincipal="#F59E0B"
            corFundo="bg-[#FEF3C7]"
            ativo={verDestacados}
            onPress={() => setFiltro("destacados")}
          />
          <FiltroCategoria
            titulo="Em Alta"
            icone="local-fire-department"
            corPrincipal="#DC2626"
            corFundo="bg-[#FEE2E2]"
            ativo={verAlta}
            onPress={() => setFiltro("alta")}
          />
        </ScrollView>
        {filtro === "todos" && (
          <>
            <View className="px-5 mb-8">
              <TouchableOpacity
                className="bg-[#EAF3EE] rounded-2xl p-3 relative overflow-hidden"
                onPress={() => setEscolhendoCidade(true)}
                activeOpacity={0.8}
              >
                <View className="flex-row items-center mb-2">
                  <MaterialIcons name="location-on" size={14} color="#00995D" />
                  <Text className="text-[10px] font-bold text-[#00995D] ml-1 tracking-widest uppercase">
                    {cidade || "Todas as cidades"} • Alterar
                  </Text>
                </View>
                <Text className="text-xl font-black text-[#00331D] mb-2 leading-tight">
                  Compre e venda perto de você
                </Text>
                <Text className="text-xs text-[#005232] leading-relaxed">
                  Negociação rápida, sem frete caro e direto com seus vizinhos.
                </Text>
                <View className="absolute right-4 top-1/2 -translate-y-6 w-12 h-12 bg-white rounded-full items-center justify-center shadow-sm elevation-2">
                  <MaterialIcons
                    name="edit-location"
                    size={40}
                    color="#006D43"
                  />
                </View>
              </TouchableOpacity>
            </View>
            <View className="pl-5 mb-8">
              <Text className="text-lg font-bold text-[#111] mb-4">
                Vendedores Locais Verificados
              </Text>
              {lojas.length === 0 ? (
                <Text className="text-xs text-[#6D7A70] pr-5">
                  Nenhuma loja verificada ainda.
                </Text>
              ) : (
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {lojas.slice(0, 8).map((loja) => (
                    <LojaAvatar
                      key={loja.id}
                      nome={loja.nome}
                      fotoUrl={loja.foto_url}
                      onPress={() =>
                        router.push({
                          pathname: "/vendedor/[id]",
                          params: { id: String(loja.id) },
                        })
                      }
                    />
                  ))}
                  <TouchableOpacity
                    className="items-center mr-5 px-2"
                    onPress={() => router.push("/lojas")}
                  >
                    <View className="w-16 h-16 bg-[#F2F5F9] rounded-full items-center justify-center mb-1.5">
                      <MaterialIcons
                        name="arrow-forward"
                        size={24}
                        color="#6D7A70"
                      />
                    </View>
                    <Text className="text-[11px] font-bold text-[#6D7A70]">
                      Ver mais
                    </Text>
                  </TouchableOpacity>
                </ScrollView>
              )}
            </View>
          </>
        )}
        <View className="px-5 flex-row justify-between items-end mb-4">
          <View>
            <Text className="text-lg font-bold text-[#111]">
              {verAlta
                ? "Em Alta"
                : verDestacados
                  ? "Anúncios em Destaque"
                  : "Anúncios Recentes"}
            </Text>
            <Text className="text-xs text-[#6D7A70]">
              {verAlta
                ? `Os 10 mais favoritados ${cidade ? `em ${cidade}` : "de todas as cidades"}`
                : verDestacados
                  ? `Destaques ${cidade ? `em ${cidade}` : "de todas as cidades"}`
                  : `Os produtos mais novos ${cidade ? `de ${cidade}` : "de todas as cidades"}`}
            </Text>
          </View>
          <TouchableOpacity
            className="flex-row items-center"
            onPress={() => router.push("/(tabs)/explorar")}
          >
            <Text className="text-xs font-bold text-[#006D43] mr-1">
              Ver todos
            </Text>
            <MaterialIcons name="arrow-forward" size={16} color="#006D43" />
          </TouchableOpacity>
        </View>
        <View className="px-5">
          <ListaProdutos
            produtos={produtosVisiveis}
            carregando={carregando}
            erro={erro}
            onTentarDeNovo={carregarTudo}
            numerada={verAlta}
            vazioTitulo={
              verAlta
                ? "Nenhum produto em alta"
                : verDestacados
                  ? "Nenhum anúncio em destaque"
                  : cidade
                    ? "Nenhum anúncio nesta cidade"
                    : undefined
            }
            vazioTexto={
              verAlta
                ? "Os produtos favoritados aparecem aqui."
                : verDestacados
                  ? "Destaque um anúncio seu pela aba Perfil."
                  : cidade
                    ? "Toque na localização para escolher outra cidade."
                    : undefined
            }
          />
        </View>
      </ScrollView>
      <SeletorCidade
        visivel={escolhendoCidade}
        onFechar={() => setEscolhendoCidade(false)}
      />
    </SafeAreaView>
  );
}

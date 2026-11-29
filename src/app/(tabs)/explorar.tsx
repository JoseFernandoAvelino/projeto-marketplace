import { useFocusEffect, useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BarraBusca } from "../../components/BarraBusca";
import { CabecalhoAba } from "../../components/CabecalhoAba";
import { CategoriaQuadrado } from "../../components/CategoriaQuadrado";
import { FiltroChip } from "../../components/FiltroChip";
import { ListaProdutos } from "../../components/ListaProdutos";
import { ModalCondicao } from "../../components/ModalCondicao";
import { ModalPreco } from "../../components/ModalPreco";
import { SeletorCidade } from "../../components/SeletorCidade";
import { api } from "../../lib/api";
import { escolherCidade, useCidade } from "../../lib/cidade";
import {
  adicionarFiltros,
  Filtros,
  rotuloDaCondicao,
  rotuloDoPreco,
  SEM_FILTROS,
  temFiltro,
} from "../../lib/filtros";
import { CATEGORIAS, Produto } from "../../lib/produtos";
import { idDoVisitante } from "../../lib/sessao";

export default function Explorar() {
  const cidade = useCidade();
  const [janela, setJanela] = useState<"cidade" | "preco" | "condicao" | null>(
    null,
  );
  const [filtros, setFiltros] = useState<Filtros>(SEM_FILTROS);
  const params = useLocalSearchParams<{ busca?: string }>();
  const [busca, setBusca] = useState(params.busca ?? "");
  const [categoria, setCategoria] = useState("");
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const filtrando = temFiltro(filtros) || cidade !== "" || categoria !== "";

  async function buscarProdutos() {
    setCarregando(true);
    setErro("");
    try {
      const consulta = new URLSearchParams();
      consulta.append("usuario_id", String(idDoVisitante()));
      if (busca.trim()) consulta.append("busca", busca.trim());
      if (categoria) consulta.append("categoria", categoria);
      if (cidade) consulta.append("cidade", cidade);
      adicionarFiltros(consulta, filtros);
      setProdutos(await api<Produto[]>(`/produtos?${consulta.toString()}`));
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Erro ao buscar os produtos.");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    if (params.busca !== undefined) setBusca(params.busca);
  }, [params.busca]);

  useFocusEffect(
    useCallback(() => {
      const espera = setTimeout(buscarProdutos, 400);
      return () => clearTimeout(espera);
    }, [busca, categoria, cidade, filtros]),
  );

  function mudarFiltros(mudanca: Partial<Filtros>) {
    setFiltros((atuais) => ({ ...atuais, ...mudanca }));
  }

  function limparTudo() {
    setFiltros(SEM_FILTROS);
    setCategoria("");
    escolherCidade("");
  }

  return (
    <SafeAreaView className="flex-1 bg-[#F7F8FC]" edges={["top"]}>
      <View className="bg-white shadow-sm elevation-1 z-10">
        <CabecalhoAba titulo="Explorar" />
        <View className="px-5 pb-4">
          <BarraBusca value={busca} onChangeText={setBusca} />
        </View>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View className="mt-4">
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20 }}
          >
            {filtrando && (
              <FiltroChip
                titulo="Limpar"
                icone="close"
                onPress={limparTudo}
              />
            )}
            <FiltroChip
              titulo={cidade || "Localização"}
              icone="location-on"
              ativo={cidade !== ""}
              onPress={() => setJanela("cidade")}
            />
            <FiltroChip
              titulo={rotuloDoPreco(filtros)}
              icone="local-offer"
              ativo={
                filtros.precoMinimo !== null || filtros.precoMaximo !== null
              }
              onPress={() => setJanela("preco")}
            />
            <FiltroChip
              titulo={rotuloDaCondicao(filtros)}
              icone="star-border"
              ativo={filtros.condicoes.length > 0}
              onPress={() => setJanela("condicao")}
            />
            <FiltroChip
              titulo="Entrega"
              icone="local-shipping"
              ativo={filtros.fazEntrega}
              onPress={() => mudarFiltros({ fazEntrega: !filtros.fazEntrega })}
            />
            <FiltroChip
              titulo="Aceita Troca"
              icone="swap-horiz"
              ativo={filtros.aceitaTroca}
              onPress={() =>
                mudarFiltros({ aceitaTroca: !filtros.aceitaTroca })
              }
            />
          </ScrollView>
        </View>
        <View className="px-5 mt-6">
          <Text className="text-sm font-black text-[#111] mb-4 uppercase tracking-wider">
            Filtrar por categorias
          </Text>
          <View className="flex-row flex-wrap justify-between">
            {CATEGORIAS.map((cat) => (
              <CategoriaQuadrado
                key={cat.id}
                titulo={cat.nome}
                icone={cat.icone}
                selecionado={categoria === cat.id}
                onPress={() => setCategoria(categoria === cat.id ? "" : cat.id)}
              />
            ))}
          </View>
        </View>
        <View className="px-5 mt-2">
          <Text className="text-sm font-black text-[#111] mb-4 uppercase tracking-wider">
            {busca.trim() || filtrando
              ? carregando
                ? "Resultados"
                : `Resultados (${produtos.length})`
              : "Todos os produtos"}
          </Text>
          <ListaProdutos
            produtos={produtos}
            carregando={carregando}
            erro={erro}
            onTentarDeNovo={buscarProdutos}
            vazioTexto={
              filtrando
                ? "Tente remover algum filtro ou pesquisar outro termo."
                : undefined
            }
          />
        </View>
      </ScrollView>
      <SeletorCidade
        visivel={janela === "cidade"}
        onFechar={() => setJanela(null)}
      />
      {janela === "preco" && (
        <ModalPreco
          minimo={filtros.precoMinimo}
          maximo={filtros.precoMaximo}
          onAplicar={(precoMinimo, precoMaximo) => {
            mudarFiltros({ precoMinimo, precoMaximo });
            setJanela(null);
          }}
          onFechar={() => setJanela(null)}
        />
      )}
      {janela === "condicao" && (
        <ModalCondicao
          selecionadas={filtros.condicoes}
          onMudar={(condicoes) => mudarFiltros({ condicoes })}
          onFechar={() => setJanela(null)}
        />
      )}
    </SafeAreaView>
  );
}

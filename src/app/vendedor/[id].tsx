import { FontAwesome, MaterialIcons } from "@expo/vector-icons";
import { useFocusEffect, useLocalSearchParams } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Avatar } from "../../components/Avatar";
import { CabecalhoTela } from "../../components/CabecalhoTela";
import { ListaProdutos } from "../../components/ListaProdutos";
import { OpcoesDeContato } from "../../components/OpcoesDeContato";
import { SeloVerificado } from "../../components/SeloVerificado";
import { api } from "../../lib/api";
import { ligar } from "../../lib/contato";
import { Produto } from "../../lib/produtos";
import { idDoVisitante } from "../../lib/sessao";
import { mascaraTelefone } from "../../lib/mascaras";
import { mesDeCadastro, Vendedor } from "../../lib/vendedores";

export default function PerfilVendedor() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [vendedor, setVendedor] = useState<Vendedor | null>(null);
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [contatoAberto, setContatoAberto] = useState(false);

  async function carregar() {
    setCarregando(true);
    setErro("");
    try {
      const [dados, anuncios] = await Promise.all([
        api<Vendedor>(`/usuarios/${id}`),
        api<Produto[]>(
          `/produtos?vendedor_id=${id}&incluir_vendidos=true&usuario_id=${idDoVisitante()}`,
        ),
      ]);
      setVendedor(dados);
      setProdutos(anuncios);
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Erro ao carregar o perfil.");
    } finally {
      setCarregando(false);
    }
  }

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [id]),
  );

  const ehLoja = vendedor?.tipo === "loja";
  const disponiveis = produtos.filter((produto) => !produto.vendido);
  const vendidos = produtos.filter((produto) => produto.vendido);

  return (
    <SafeAreaView className="flex-1 bg-[#F7F8FC]" edges={["top"]}>
      <CabecalhoTela titulo={ehLoja ? "Loja" : "Perfil"} />
      {!vendedor ? (
        <View className="flex-1 items-center justify-center px-8">
          {erro ? (
            <>
              <MaterialIcons name="error-outline" size={40} color="#A0AAB2" />
              <Text className="text-sm text-[#6D7A70] text-center mt-2">
                {erro}
              </Text>
              <TouchableOpacity
                onPress={carregar}
                className="mt-3 px-4 py-2 bg-[#E8EEF5] rounded-full"
              >
                <Text className="text-xs font-bold text-[#006D43]">
                  Tentar de novo
                </Text>
              </TouchableOpacity>
            </>
          ) : (
            <ActivityIndicator size="large" color="#006D43" />
          )}
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 40 }}
        >
          <View className="items-center bg-white rounded-b-3xl px-5 pt-6 pb-6 shadow-sm elevation-1">
            <Avatar
              fotoUrl={vendedor.foto_url}
              ehLoja={ehLoja}
              tamanho={96}
            />
            <Text className="text-xl font-black text-[#111] mt-3 text-center">
              {vendedor.nome}
            </Text>
            {vendedor.verificado && (
              <View className="mt-2">
                <SeloVerificado ehLoja={ehLoja} />
              </View>
            )}
            <Text className="text-[11px] text-[#6D7A70] mt-2">
              No app desde {mesDeCadastro(vendedor.criado_em)}
            </Text>
            {ehLoja && vendedor.telefone ? (
              <TouchableOpacity
                className="flex-row items-center bg-[#006D43] rounded-full px-5 py-3 mt-4"
                onPress={() =>
                  vendedor.whatsapp
                    ? setContatoAberto(true)
                    : ligar(vendedor.telefone!)
                }
              >
                {vendedor.whatsapp ? (
                  <FontAwesome name="whatsapp" size={18} color="#FFF" />
                ) : (
                  <MaterialIcons name="phone" size={16} color="#FFF" />
                )}
                <Text className="text-white text-sm font-bold ml-2">
                  {mascaraTelefone(vendedor.telefone)}
                </Text>
              </TouchableOpacity>
            ) : null}
          </View>
          <View className="px-5 mt-6">
            <Text className="text-lg font-bold text-[#111] mb-4">
              Produtos disponíveis ({disponiveis.length})
            </Text>
            <ListaProdutos
              produtos={disponiveis}
              carregando={carregando}
              erro={erro}
              onTentarDeNovo={carregar}
              vazioTitulo="Nenhum produto disponível"
              vazioTexto="Este vendedor não tem anúncios disponíveis agora."
            />
            {!carregando && !erro && vendidos.length > 0 && (
              <View className="mt-4">
                <Text className="text-lg font-bold text-[#111] mb-4">
                  Vendidos e esgotados ({vendidos.length})
                </Text>
                <ListaProdutos
                  produtos={vendidos}
                  carregando={false}
                  erro=""
                  onTentarDeNovo={carregar}
                />
              </View>
            )}
          </View>
        </ScrollView>
      )}
      {contatoAberto && vendedor?.telefone ? (
        <OpcoesDeContato
          telefone={vendedor.telefone}
          onFechar={() => setContatoAberto(false)}
        />
      ) : null}
    </SafeAreaView>
  );
}

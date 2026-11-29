import { MaterialIcons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { api } from "../lib/api";
import { escolherCidade, useCidade } from "../lib/cidade";
import { obterEnderecoAtual } from "../lib/localizacao";

interface Cidade {
  cidade: string;
  estado: string;
  total: number;
}

interface SeletorCidadeProps {
  visivel: boolean;
  onFechar: () => void;
}

export function SeletorCidade({ visivel, onFechar }: SeletorCidadeProps) {
  const insets = useSafeAreaInsets();
  const selecionada = useCidade();
  const [cidades, setCidades] = useState<Cidade[]>([]);
  const [localizando, setLocalizando] = useState(false);
  const [erro, setErro] = useState("");

  useEffect(() => {
    if (!visivel) return;
    setErro("");
    api<Cidade[]>("/cidades")
      .then(setCidades)
      .catch(() => setErro("Não foi possível carregar as cidades."));
  }, [visivel]);

  function escolher(cidade: string) {
    escolherCidade(cidade);
    onFechar();
  }

  async function usarMinhaLocalizacao() {
    setErro("");
    setLocalizando(true);
    try {
      const endereco = await obterEnderecoAtual();
      escolher(endereco.cidade);
    } catch (e) {
      setErro(
        e instanceof Error ? e.message : "Não foi possível localizar você.",
      );
    } finally {
      setLocalizando(false);
    }
  }

  const opcoes = [
    { cidade: "", rotulo: "Todas as cidades", detalhe: "" },
    ...cidades.map((item) => ({
      cidade: item.cidade,
      rotulo: item.estado
        ? `${item.cidade} - ${item.estado}`
        : item.cidade,
      detalhe: item.total === 1 ? "1 anúncio" : `${item.total} anúncios`,
    })),
  ];

  return (
    <Modal
      visible={visivel}
      transparent
      animationType="slide"
      onRequestClose={onFechar}
    >
      <View className="flex-1 bg-black/50 justify-end">
        <View
          className="bg-white rounded-t-3xl px-5 pt-5 max-h-[75%]"
          style={{ paddingBottom: Math.max(insets.bottom, 16) }}
        >
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-black text-[#111]">
              Escolher localização
            </Text>
            <TouchableOpacity onPress={onFechar} className="p-1">
              <MaterialIcons name="close" size={22} color="#6D7A70" />
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            className="flex-row items-center justify-center bg-[#006D43] rounded-full h-12"
            onPress={usarMinhaLocalizacao}
            disabled={localizando}
          >
            {localizando ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <MaterialIcons name="my-location" size={18} color="#FFF" />
            )}
            <Text className="text-white font-bold ml-2">
              {localizando ? "Localizando..." : "Usar minha localização"}
            </Text>
          </TouchableOpacity>
          {erro ? (
            <Text className="text-[#D32F2F] text-xs text-center font-bold mt-3">
              {erro}
            </Text>
          ) : null}
          <ScrollView className="mt-3" showsVerticalScrollIndicator={false}>
            {opcoes.map((opcao) => {
              const ativa =
                opcao.cidade.toLowerCase() === selecionada.toLowerCase();
              return (
                <TouchableOpacity
                  key={opcao.cidade || "todas"}
                  className="flex-row items-center py-3.5 border-b border-[#F2F5F9]"
                  onPress={() => escolher(opcao.cidade)}
                >
                  <MaterialIcons
                    name={ativa ? "radio-button-checked" : "location-city"}
                    size={20}
                    color={ativa ? "#006D43" : "#A0AAB2"}
                  />
                  <Text
                    className={`flex-1 text-sm ml-3 ${ativa ? "font-black text-[#006D43]" : "font-bold text-[#111]"}`}
                  >
                    {opcao.rotulo}
                  </Text>
                  <Text className="text-[11px] text-[#6D7A70]">
                    {opcao.detalhe}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

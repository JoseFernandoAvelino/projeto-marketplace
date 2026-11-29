import { MaterialIcons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CabecalhoTela } from "../components/CabecalhoTela";
import { api } from "../lib/api";
import { Loja } from "../lib/vendedores";

export default function Lojas() {
  const [lojas, setLojas] = useState<Loja[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  async function carregarLojas() {
    setCarregando(true);
    setErro("");
    try {
      setLojas(await api<Loja[]>("/lojas"));
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Erro ao carregar as lojas.");
    } finally {
      setCarregando(false);
    }
  }

  useFocusEffect(
    useCallback(() => {
      carregarLojas();
    }, []),
  );

  return (
    <SafeAreaView className="flex-1 bg-[#F7F8FC]" edges={["top"]}>
      <CabecalhoTela titulo="Lojas Verificadas" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
      >
        {carregando ? (
          <ActivityIndicator
            size="large"
            color="#006D43"
            style={{ marginTop: 40 }}
          />
        ) : erro ? (
          <View className="items-center py-8">
            <MaterialIcons name="wifi-off" size={40} color="#A0AAB2" />
            <Text className="text-xs text-[#6D7A70] text-center mt-2">
              {erro}
            </Text>
            <TouchableOpacity
              onPress={carregarLojas}
              className="mt-3 px-4 py-2 bg-[#E8EEF5] rounded-full"
            >
              <Text className="text-xs font-bold text-[#006D43]">
                Tentar de novo
              </Text>
            </TouchableOpacity>
          </View>
        ) : lojas.length === 0 ? (
          <Text className="text-sm text-[#6D7A70] text-center mt-10">
            Nenhuma loja cadastrada ainda.
          </Text>
        ) : (
          lojas.map((loja) => (
            <TouchableOpacity
              key={loja.id}
              className="flex-row items-center bg-white rounded-2xl p-4 mb-3 shadow-sm elevation-1"
              onPress={() =>
                router.push({
                  pathname: "/vendedor/[id]",
                  params: { id: String(loja.id) },
                })
              }
            >
              <View className="w-12 h-12 rounded-full bg-[#E8EEF5] items-center justify-center">
                <MaterialIcons name="storefront" size={24} color="#006D43" />
              </View>
              <View className="flex-1 ml-3">
                <View className="flex-row items-center">
                  <Text
                    className="text-sm font-bold text-[#111] shrink"
                    numberOfLines={1}
                  >
                    {loja.nome}
                  </Text>
                  <MaterialIcons
                    name="verified"
                    size={14}
                    color="#00995D"
                    style={{ marginLeft: 4 }}
                  />
                </View>
                <Text className="text-[11px] text-[#6D7A70] mt-0.5">
                  {loja.total_produtos === 1
                    ? "1 produto disponível"
                    : `${loja.total_produtos} produtos disponíveis`}
                </Text>
              </View>
              <MaterialIcons name="chevron-right" size={24} color="#A0AAB2" />
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

import { MaterialIcons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CabecalhoTela } from "../../components/CabecalhoTela";
import { ConfiguracaoItem } from "../../components/ConfiguracaoItem";
import { buscarConta } from "../../lib/conta";
import { sair, usuarioAtual, useUsuario } from "../../lib/sessao";

export default function Configuracoes() {
  const usuario = useUsuario();

  useFocusEffect(
    useCallback(() => {
      const atual = usuarioAtual();
      if (atual) buscarConta(atual.id).catch(() => {});
    }, []),
  );

  function sairDaConta() {
    router.dismissAll();
    router.replace("/");
    sair();
  }

  return (
    <SafeAreaView className="flex-1 bg-[#F7F8FC]" edges={["top", "bottom"]}>
      <CabecalhoTela titulo="Configurações" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1, padding: 20 }}
      >
        {usuario && (
          <View className="bg-white rounded-2xl px-4 py-1 border border-[#F2F5F9] shadow-sm elevation-1">
            <ConfiguracaoItem
              titulo="Dados Pessoais e Endereço"
              subtitulo="Altere seus dados, endereço e senha"
              icone="badge"
              onPress={() => router.push("/configuracoes/dados")}
            />
            <ConfiguracaoItem
              titulo="Verificação"
              subtitulo={
                usuario.verificado
                  ? "Sua conta já tem o selo de verificado"
                  : "Ative a verificação e ganhe o selo de verificado"
              }
              icone={usuario.verificado ? "verified" : "security"}
              alerta={!usuario.verificado}
              onPress={() => router.push("/configuracoes/verificacao")}
            />
          </View>
        )}
        <View className="flex-1 justify-end mt-8">
          <TouchableOpacity
            className="flex-row items-center justify-center py-4 bg-white rounded-2xl border border-[#F2F5F9] shadow-sm elevation-1"
            onPress={sairDaConta}
          >
            <MaterialIcons name="logout" size={20} color="#D32F2F" />
            <Text className="text-sm font-bold text-[#D32F2F] ml-2">
              Sair da Conta
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

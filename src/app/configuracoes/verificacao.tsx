import { MaterialIcons } from "@expo/vector-icons";
import { useState } from "react";
import { Alert, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Avatar } from "../../components/Avatar";
import { Botao } from "../../components/Botao";
import { CabecalhoTela } from "../../components/CabecalhoTela";
import { SeloVerificado } from "../../components/SeloVerificado";
import { verificarConta } from "../../lib/conta";
import { useUsuario } from "../../lib/sessao";

export default function Verificacao() {
  const usuario = useUsuario();
  const [verificando, setVerificando] = useState(false);
  const ehLoja = usuario?.tipo === "loja";
  const beneficios = [
    "Selo de verificado no seu perfil",
    "Selo nos seus anúncios e conversas",
    ...(ehLoja ? ["Sua loja aparece em Vendedores Locais Verificados"] : []),
  ];

  async function ativar() {
    setVerificando(true);
    try {
      await verificarConta(usuario!.id);
      Alert.alert("Conta verificada", "Você ganhou o selo de verificado.");
    } catch (e) {
      Alert.alert(
        "Erro",
        e instanceof Error ? e.message : "Não foi possível verificar a conta.",
      );
    } finally {
      setVerificando(false);
    }
  }

  function confirmar() {
    Alert.alert(
      "Ativar verificação",
      "Deseja ativar a verificação da sua conta?",
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Ativar", onPress: ativar },
      ],
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-[#F7F8FC]" edges={["top", "bottom"]}>
      <CabecalhoTela titulo="Verificação" />
      {usuario && (
        <ScrollView contentContainerStyle={{ padding: 20 }}>
          <View className="items-center bg-white rounded-2xl p-6 shadow-sm elevation-1">
            <Avatar fotoUrl={usuario.foto_url} ehLoja={ehLoja} tamanho={80} />
            <Text className="text-lg font-black text-[#111] mt-3 mb-2 text-center">
              {usuario.nome}
            </Text>
            {usuario.verificado ? (
              <SeloVerificado ehLoja={ehLoja} />
            ) : (
              <View className="flex-row items-center bg-[#F2F5F9] px-2 py-1 rounded-full">
                <MaterialIcons name="info-outline" size={12} color="#6D7A70" />
                <Text className="text-[10px] font-bold text-[#6D7A70] ml-1">
                  Não verificado
                </Text>
              </View>
            )}
          </View>
          <View className="bg-white rounded-2xl p-5 mt-4 shadow-sm elevation-1">
            <Text className="text-base font-bold text-[#111] mb-3">
              {usuario.verificado
                ? "Sua conta está verificada"
                : "O que você ganha ao verificar"}
            </Text>
            {beneficios.map((beneficio) => (
              <View key={beneficio} className="flex-row items-center mb-2">
                <MaterialIcons name="check-circle" size={16} color="#00995D" />
                <Text className="flex-1 text-xs text-[#555] ml-2">
                  {beneficio}
                </Text>
              </View>
            ))}
            {!usuario.verificado && (
              <Botao
                titulo={verificando ? "Verificando..." : "Ativar verificação"}
                icone="verified"
                onPress={confirmar}
                disabled={verificando}
                style={{ marginTop: 12 }}
              />
            )}
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

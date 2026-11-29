import { router } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Botao } from "../components/Botao";
import { CabecalhoAuth } from "../components/CabecalhoAuth";
import { Input } from "../components/Input";
import { api } from "../lib/api";

function voltarParaOLogin() {
  if (router.canGoBack()) router.back();
  else router.replace("/");
}

export default function EsqueciSenha() {
  const [email, setEmail] = useState("");
  const [novaSenha, setNovaSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [salvando, setSalvando] = useState(false);

  async function redefinir() {
    setErro("");
    if (!email.trim() || !novaSenha || !confirmarSenha) {
      return setErro("Preencha todos os campos.");
    }
    if (novaSenha !== confirmarSenha) {
      return setErro("As senhas não coincidem.");
    }
    setSalvando(true);
    try {
      await api("/redefinir-senha", {
        metodo: "POST",
        corpo: { email: email.trim(), nova_senha: novaSenha },
      });
      setSucesso("Senha alterada! Voltando para o login...");
      setTimeout(voltarParaOLogin, 1500);
    } catch (e) {
      setErro(
        e instanceof Error ? e.message : "Não foi possível alterar a senha.",
      );
      setSalvando(false);
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-[#F7F8FC]">
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        <ScrollView
          className="flex-1 bg-[#F7F8FC]"
          contentContainerStyle={{
            flexGrow: 1,
            paddingHorizontal: 20,
            paddingTop: 32,
            paddingBottom: 32,
            alignItems: "center",
          }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <CabecalhoAuth
            icone="lock-reset"
            titulo="Redefinir Senha"
            subtitulo={
              "Informe o e-mail da sua conta\ne crie uma nova senha."
            }
          />
          <View className="w-full bg-white rounded-2xl p-6 shadow-sm elevation-2">
            <Text className="text-xs font-bold text-[#555] mb-2">E-mail</Text>
            <Input
              icone="mail-outline"
              placeholder="seuemail@exemplo.com"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
            <Text className="text-xs font-bold text-[#555] mb-2 -mt-1">
              Nova senha (mín. 6 caracteres)
            </Text>
            <Input
              icone="lock-outline"
              placeholder="Crie uma nova senha"
              value={novaSenha}
              onChangeText={setNovaSenha}
              ehSenha
            />
            <Text className="text-xs font-bold text-[#555] mb-2 -mt-1">
              Confirmar nova senha
            </Text>
            <Input
              icone="lock-outline"
              placeholder="Repita a nova senha"
              value={confirmarSenha}
              onChangeText={setConfirmarSenha}
              ehSenha
            />
            {erro ? (
              <Text className="text-[#D32F2F] text-xs text-center mb-4 font-bold">
                {erro}
              </Text>
            ) : null}
            {sucesso ? (
              <Text className="text-[#00995D] text-[13px] text-center mb-4 font-bold">
                {sucesso}
              </Text>
            ) : null}
            <Botao
              titulo={salvando ? "Salvando..." : "Alterar senha"}
              icone="check"
              onPress={redefinir}
              disabled={salvando}
            />
          </View>
          <View className="flex-row mt-8 items-center justify-center">
            <Text className="text-sm text-[#666]">Lembrou a senha? </Text>
            <TouchableOpacity onPress={voltarParaOLogin}>
              <Text className="text-sm font-bold text-[#008B74]">Entrar</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

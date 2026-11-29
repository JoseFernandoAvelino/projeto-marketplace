import { router } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Botao } from "../components/Botao";
import { CabecalhoAuth } from "../components/CabecalhoAuth";
import { Input } from "../components/Input";
import { SeletorTipoConta, TipoConta } from "../components/SeletorTipoConta";
import { ToggleSwitch } from "../components/ToggleSwitch";
import { api } from "../lib/api";
import { mascaraCnpj, mascaraCpf, mascaraTelefone } from "../lib/mascaras";

export default function Cadastro() {
  const [tipo, setTipo] = useState<TipoConta>("cliente");
  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [cnpj, setCnpj] = useState("");
  const [telefone, setTelefone] = useState("");
  const [whatsapp, setWhatsapp] = useState(false);
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [carregando, setCarregando] = useState(false);
  const ehLoja = tipo === "loja";

  function trocarTipo(novoTipo: TipoConta) {
    setTipo(novoTipo);
    setErro("");
    setSucesso("");
  }

  async function lidarComCadastro() {
    setErro("");
    setSucesso("");
    const documento = ehLoja ? cnpj : cpf;
    if (
      !nome.trim() ||
      !documento.trim() ||
      (ehLoja && !telefone.trim()) ||
      !email.trim() ||
      !senha
    ) {
      return setErro("Preencha todos os campos.");
    }
    if (senha !== confirmarSenha) return setErro("As senhas não coincidem.");
    setCarregando(true);
    try {
      const dados = { nome: nome.trim(), email: email.trim(), senha };
      await api(ehLoja ? "/lojas" : "/usuarios", {
        metodo: "POST",
        corpo: ehLoja
          ? { ...dados, cnpj, telefone, whatsapp }
          : { ...dados, cpf },
      });
      setSucesso("Cadastro realizado! Redirecionando...");
      setTimeout(() => router.replace("/"), 1200);
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Não foi possível cadastrar.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-[#F7F8FC]">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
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
            icone={ehLoja ? "add-business" : "person-add-alt-1"}
            titulo={ehLoja ? "Cadastrar Loja" : "Criar Conta"}
            subtitulo={
              ehLoja
                ? "Divulgue sua loja e venda para\ncompradores da sua cidade."
                : "Junte-se à nossa comunidade e comece\na comprar e vender hoje mesmo."
            }
          />
          <View className="w-full bg-white rounded-2xl p-6 shadow-sm elevation-2">
            <SeletorTipoConta tipo={tipo} onTrocar={trocarTipo} />
            <Text className="text-xs font-bold text-[#555] mb-2">
              {ehLoja ? "Nome da loja" : "Nome completo"}
            </Text>
            <Input
              icone={ehLoja ? "storefront" : "person-outline"}
              placeholder={ehLoja ? "Nome da loja" : "Seu nome"}
              value={nome}
              onChangeText={setNome}
              autoCapitalize="words"
              maxLength={100}
            />
            <Text className="text-xs font-bold text-[#555] mb-2 -mt-1">
              {ehLoja ? "CNPJ" : "CPF"}
            </Text>
            {ehLoja ? (
              <Input
                key="cnpj"
                icone="business"
                placeholder="00.000.000/0000-00"
                value={cnpj}
                onChangeText={(texto) => setCnpj(mascaraCnpj(texto))}
                keyboardType="numeric"
                maxLength={18}
              />
            ) : (
              <Input
                key="cpf"
                icone="badge"
                placeholder="000.000.000-00"
                value={cpf}
                onChangeText={(texto) => setCpf(mascaraCpf(texto))}
                keyboardType="numeric"
                maxLength={14}
              />
            )}
            {ehLoja && (
              <>
                <Text className="text-xs font-bold text-[#555] mb-2 -mt-1">
                  Telefone com DDD
                </Text>
                <Input
                  icone="phone"
                  placeholder="8190000-0000"
                  value={telefone}
                  onChangeText={(texto) => setTelefone(mascaraTelefone(texto))}
                  keyboardType="phone-pad"
                  maxLength={12}
                />
                <View className="mb-5">
                  <ToggleSwitch
                    ativo={whatsapp}
                    onToggle={() => setWhatsapp(!whatsapp)}
                    titulo="Esse número é WhatsApp"
                    subtitulo="Clientes poderão iniciar uma conversa"
                  />
                </View>
              </>
            )}
            <Text className="text-xs font-bold text-[#555] mb-2 -mt-1">
              E-mail
            </Text>
            <Input
              icone="mail-outline"
              placeholder="seuemail@exemplo.com"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
            <Text className="text-xs font-bold text-[#555] mb-2 -mt-1">
              Senha (mín. 6 caracteres)
            </Text>
            <Input
              icone="lock-outline"
              placeholder="Crie uma senha forte"
              value={senha}
              onChangeText={setSenha}
              ehSenha
            />
            <Text className="text-xs font-bold text-[#555] mb-2 -mt-1">
              Confirmar senha
            </Text>
            <Input
              icone="lock-outline"
              placeholder="Repita sua senha"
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
              titulo={
                carregando
                  ? "Cadastrando..."
                  : ehLoja
                    ? "Cadastrar Loja"
                    : "Cadastrar"
              }
              icone="check"
              onPress={lidarComCadastro}
              disabled={carregando}
            />
          </View>
          <View className="flex-row mt-8 items-center justify-center">
            <Text className="text-sm text-[#666]">Já tem conta? </Text>
            <TouchableOpacity onPress={() => router.replace("/")}>
              <Text className="text-sm font-bold text-[#008B74]">Entrar</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

import { MaterialIcons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Botao } from "../../components/Botao";
import { CabecalhoTela } from "../../components/CabecalhoTela";
import { Input } from "../../components/Input";
import { ToggleSwitch } from "../../components/ToggleSwitch";
import { buscarConta, Conta, salvarDados, trocarSenha } from "../../lib/conta";
import { obterEnderecoAtual } from "../../lib/localizacao";
import { mascaraTelefone } from "../../lib/mascaras";
import { usuarioAtual } from "../../lib/sessao";

function Rotulo({ texto }: { texto: string }) {
  return (
    <Text className="text-xs font-bold text-[#555] mb-2 -mt-1">{texto}</Text>
  );
}

function Cartao({
  titulo,
  children,
}: {
  titulo: string;
  children: React.ReactNode;
}) {
  return (
    <View className="bg-white rounded-2xl p-5 mb-4 shadow-sm elevation-1">
      <Text className="text-base font-bold text-[#111] mb-4">{titulo}</Text>
      {children}
    </View>
  );
}

export default function DadosDaConta() {
  const [conta, setConta] = useState<Conta | null>(null);
  const [erro, setErro] = useState("");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [whatsapp, setWhatsapp] = useState(false);
  const [cidade, setCidade] = useState("");
  const [estado, setEstado] = useState("");
  const [senhaDoEmail, setSenhaDoEmail] = useState("");
  const [senhaAtual, setSenhaAtual] = useState("");
  const [novaSenha, setNovaSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [localizando, setLocalizando] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [trocando, setTrocando] = useState(false);

  function preencher(dados: Conta) {
    setConta(dados);
    setNome(dados.nome);
    setEmail(dados.email);
    setTelefone(mascaraTelefone(dados.telefone ?? ""));
    setWhatsapp(dados.whatsapp);
    setCidade(dados.cidade);
    setEstado(dados.estado);
    setSenhaDoEmail("");
  }

  async function carregar() {
    const usuario = usuarioAtual();
    if (!usuario) return setErro("Faça login para ver seus dados.");
    setErro("");
    try {
      preencher(await buscarConta(usuario.id));
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Erro ao carregar seus dados.");
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  async function usarMinhaLocalizacao() {
    setLocalizando(true);
    try {
      const endereco = await obterEnderecoAtual();
      setCidade(endereco.cidade);
      setEstado(endereco.estado);
    } catch (e) {
      Alert.alert(
        "Localização",
        e instanceof Error ? e.message : "Não foi possível localizar você.",
      );
    } finally {
      setLocalizando(false);
    }
  }

  async function salvar() {
    setSalvando(true);
    try {
      preencher(
        await salvarDados(conta!.id, {
          nome,
          email,
          cidade,
          estado,
          telefone,
          whatsapp,
          senha_atual: senhaDoEmail,
        }),
      );
      Alert.alert("Pronto!", "Seus dados foram atualizados.");
    } catch (e) {
      Alert.alert(
        "Erro",
        e instanceof Error ? e.message : "Não foi possível salvar os dados.",
      );
    } finally {
      setSalvando(false);
    }
  }

  async function alterarSenha() {
    if (!senhaAtual || !novaSenha || !confirmarSenha) {
      return Alert.alert("Atenção", "Preencha os três campos de senha.");
    }
    if (novaSenha !== confirmarSenha) {
      return Alert.alert("Atenção", "As senhas não coincidem.");
    }
    setTrocando(true);
    try {
      await trocarSenha(conta!.id, senhaAtual, novaSenha);
      setSenhaAtual("");
      setNovaSenha("");
      setConfirmarSenha("");
      Alert.alert("Pronto!", "Sua senha foi alterada.");
    } catch (e) {
      Alert.alert(
        "Erro",
        e instanceof Error ? e.message : "Não foi possível alterar a senha.",
      );
    } finally {
      setTrocando(false);
    }
  }

  const ehLoja = conta?.tipo === "loja";
  const mudouEmail = conta !== null && email.trim() !== conta.email;

  return (
    <SafeAreaView className="flex-1 bg-[#F7F8FC]" edges={["top", "bottom"]}>
      <CabecalhoTela titulo="Meus Dados" />
      {!conta ? (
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
        <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
            keyboardShouldPersistTaps="handled"
          >
            <Cartao titulo="Dados Pessoais">
              <Rotulo texto={ehLoja ? "Nome da loja" : "Nome completo"} />
              <Input
                icone={ehLoja ? "storefront" : "person-outline"}
                value={nome}
                onChangeText={setNome}
                autoCapitalize="words"
                maxLength={100}
              />
              <Rotulo
                texto={`${ehLoja ? "CNPJ" : "CPF"} (não pode ser alterado)`}
              />
              <View className="flex-row items-center bg-[#E8EEF5] rounded-xl h-[52px] px-4 mb-5">
                <MaterialIcons name="lock" size={20} color="#6D7A70" />
                <Text className="text-sm text-[#6D7A70] ml-1">
                  {conta.documento || "Não informado"}
                </Text>
              </View>
              {ehLoja && (
                <>
                  <Rotulo texto="Telefone com DDD" />
                  <Input
                    icone="phone"
                    placeholder="8190000-0000"
                    value={telefone}
                    onChangeText={(texto) =>
                      setTelefone(mascaraTelefone(texto))
                    }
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
              <Rotulo texto="E-mail" />
              <Input
                icone="mail-outline"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
                maxLength={150}
              />
              {mudouEmail && (
                <>
                  <Rotulo texto="Senha atual (para trocar o e-mail)" />
                  <Input
                    icone="lock-outline"
                    placeholder="Digite sua senha"
                    value={senhaDoEmail}
                    onChangeText={setSenhaDoEmail}
                    ehSenha
                  />
                </>
              )}
              <Text className="text-base font-bold text-[#111] mb-3">
                Endereço
              </Text>
              <TouchableOpacity
                className="flex-row items-center justify-center bg-[#EAF3EE] rounded-xl py-3 mb-4"
                onPress={usarMinhaLocalizacao}
                disabled={localizando}
              >
                {localizando ? (
                  <ActivityIndicator size="small" color="#006D43" />
                ) : (
                  <MaterialIcons name="my-location" size={16} color="#006D43" />
                )}
                <Text className="text-xs font-bold text-[#006D43] ml-2">
                  Usar minha localização
                </Text>
              </TouchableOpacity>
              <Rotulo texto="Cidade" />
              <Input
                icone="location-city"
                placeholder="Sua cidade"
                value={cidade}
                onChangeText={setCidade}
                autoCapitalize="words"
                maxLength={55}
              />
              <Rotulo texto="Estado (UF)" />
              <Input
                icone="map"
                placeholder="PE"
                value={estado}
                onChangeText={(texto) =>
                  setEstado(texto.replace(/[^a-zA-Z]/g, "").toUpperCase())
                }
                autoCapitalize="characters"
                maxLength={2}
              />
              <Botao
                titulo={salvando ? "Salvando..." : "Salvar alterações"}
                icone="check"
                onPress={salvar}
                disabled={salvando}
                style={{ marginTop: 0 }}
              />
            </Cartao>
            <Cartao titulo="Alterar Senha">
              <Rotulo texto="Senha atual" />
              <Input
                icone="lock-outline"
                placeholder="Digite sua senha atual"
                value={senhaAtual}
                onChangeText={setSenhaAtual}
                ehSenha
              />
              <Rotulo texto="Nova senha (mín. 6 caracteres)" />
              <Input
                icone="lock-outline"
                placeholder="Crie uma nova senha"
                value={novaSenha}
                onChangeText={setNovaSenha}
                ehSenha
              />
              <Rotulo texto="Confirmar nova senha" />
              <Input
                icone="lock-outline"
                placeholder="Repita a nova senha"
                value={confirmarSenha}
                onChangeText={setConfirmarSenha}
                ehSenha
              />
              <Botao
                titulo={trocando ? "Alterando..." : "Alterar senha"}
                icone="vpn-key"
                onPress={alterarSenha}
                disabled={trocando}
                style={{ marginTop: 0 }}
              />
            </Cartao>
          </ScrollView>
        </KeyboardAvoidingView>
      )}
    </SafeAreaView>
  );
}

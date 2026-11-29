import { FontAwesome, MaterialIcons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { router, useLocalSearchParams } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Modal,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Avatar } from "../../components/Avatar";
import { BarraDigitacaoChat } from "../../components/BarraDigitacaoChat";
import { CabecalhoTela } from "../../components/CabecalhoTela";
import { MensagemBalao } from "../../components/MensagemBalao";
import { ModalProposta } from "../../components/ModalProposta";
import { OpcoesDeContato } from "../../components/OpcoesDeContato";
import { ProdutoChatCard } from "../../components/ProdutoChatCard";
import { PropostaBalao } from "../../components/PropostaBalao";
import { api, urlDaImagem } from "../../lib/api";
import { useAtualizacaoPeriodica } from "../../lib/atualizacao";
import {
  Conversa,
  enviarImagem,
  enviarProposta,
  formatarHora,
  Mensagem,
  rotuloDoDia,
} from "../../lib/chat";
import { ligar } from "../../lib/contato";
import { formatarPreco, rotuloDeVenda } from "../../lib/produtos";
import { usuarioAtual } from "../../lib/sessao";

const SUGESTOES_DO_COMPRADOR = [
  "Ainda está disponível?",
  "Faz entrega?",
  "Qual o menor valor?",
];

const OPCOES_DE_FOTO: ImagePicker.ImagePickerOptions = {
  mediaTypes: ["images"],
  quality: 0.7,
};

export default function ChatDetalhe() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const usuario = usuarioAtual();
  const [conversa, setConversa] = useState<Conversa | null>(null);
  const [mensagens, setMensagens] = useState<Mensagem[]>([]);
  const [erro, setErro] = useState("");
  const [texto, setTexto] = useState("");
  const [ocupado, setOcupado] = useState(false);
  const [propostaAberta, setPropostaAberta] = useState(false);
  const [imagemAberta, setImagemAberta] = useState<string | null>(null);
  const [contatoAberto, setContatoAberto] = useState(false);

  const atualizar = useCallback(async () => {
    if (!usuario) return setErro("Faça login para ver a conversa.");
    try {
      const [dados, lista] = await Promise.all([
        api<Conversa>(`/conversas/${id}?usuario_id=${usuario.id}`),
        api<Mensagem[]>(`/conversas/${id}/mensagens?usuario_id=${usuario.id}`),
      ]);
      setConversa(dados);
      setMensagens(lista);
      setErro("");
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Erro ao carregar a conversa.");
    }
  }, [id, usuario]);

  useAtualizacaoPeriodica(atualizar, 3000);

  if (!conversa || !usuario) {
    return (
      <SafeAreaView className="flex-1 bg-[#F7F8FC]" edges={["top"]}>
        <CabecalhoTela titulo="Conversa" />
        <View className="flex-1 items-center justify-center px-8">
          {erro ? (
            <Text className="text-sm text-[#6D7A70] text-center">{erro}</Text>
          ) : (
            <ActivityIndicator size="large" color="#006D43" />
          )}
        </View>
      </SafeAreaView>
    );
  }

  const ehComprador = conversa.comprador_id === usuario.id;
  const podePropor =
    ehComprador &&
    conversa.produto_aceita_proposta &&
    !conversa.produto_pausado &&
    !conversa.produto_vendido;
  const avisoDoProduto =
    rotuloDeVenda({
      vendido: conversa.produto_vendido,
      tem_estoque: conversa.produto_tem_estoque,
    }) ?? (conversa.produto_pausado ? "Anúncio pausado" : null);
  const maisRecentesPrimeiro = [...mensagens].reverse();

  async function executar(acao: () => Promise<unknown>) {
    setOcupado(true);
    try {
      await acao();
      await atualizar();
      return true;
    } catch (e) {
      Alert.alert(
        "Erro",
        e instanceof Error ? e.message : "Não foi possível concluir.",
      );
      return false;
    } finally {
      setOcupado(false);
    }
  }

  async function enviarTexto() {
    const enviado = await executar(() =>
      api(`/conversas/${id}/mensagens`, {
        metodo: "POST",
        corpo: { usuario_id: usuario!.id, texto },
      }),
    );
    if (enviado) setTexto("");
  }

  async function escolherFoto(origem: "camera" | "galeria") {
    if (origem === "camera") {
      const permissao = await ImagePicker.requestCameraPermissionsAsync();
      if (permissao.status !== "granted") {
        return Alert.alert(
          "Permissão Necessária",
          "Precisamos de acesso à câmera para tirar fotos.",
        );
      }
    }
    const resultado =
      origem === "camera"
        ? await ImagePicker.launchCameraAsync(OPCOES_DE_FOTO)
        : await ImagePicker.launchImageLibraryAsync(OPCOES_DE_FOTO);

    if (!resultado.canceled) {
      await executar(() =>
        enviarImagem(Number(id), usuario!.id, resultado.assets[0].uri),
      );
    }
  }

  function anexarFoto() {
    Alert.alert("Enviar Foto", "Escolha de onde deseja enviar a foto", [
      { text: "Tirar Foto", onPress: () => escolherFoto("camera") },
      { text: "Escolher da Galeria", onPress: () => escolherFoto("galeria") },
      { text: "Cancelar", style: "cancel" },
    ]);
  }

  function abrirProposta() {
    if (mensagens.some((m) => m.proposta_status === "pendente")) {
      return Alert.alert(
        "Proposta pendente",
        "Aguarde a resposta da proposta anterior.",
      );
    }
    setPropostaAberta(true);
  }

  async function propor(valor: number) {
    setPropostaAberta(false);
    await executar(() =>
      enviarProposta(usuario!.id, conversa!.produto_id, valor),
    );
  }

  function responderProposta(
    mensagem: Mensagem,
    status: "aceita" | "recusada",
  ) {
    const verbo = status === "aceita" ? "Aceitar" : "Recusar";
    Alert.alert(
      `${verbo} Proposta`,
      `Tem certeza que deseja ${verbo.toLowerCase()} a proposta de ${formatarPreco(mensagem.proposta_valor!)}?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: verbo,
          style: status === "recusada" ? "destructive" : "default",
          onPress: () =>
            executar(() =>
              api(`/propostas/${mensagem.proposta_id}`, {
                metodo: "PUT",
                corpo: { usuario_id: usuario!.id, status },
              }),
            ),
        },
      ],
    );
  }

  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
      <SafeAreaView className="flex-1 bg-[#F7F8FC]" edges={["top"]}>
        <CabecalhoTela titulo="Conversa" />
        <View className="bg-white px-5 py-3 border-b border-[#E8EEF5] flex-row items-center justify-between shadow-sm elevation-1">
          <TouchableOpacity
            className="flex-1 flex-row items-center"
            onPress={() =>
              router.push({
                pathname: "/vendedor/[id]",
                params: { id: String(conversa.outro_id) },
              })
            }
          >
            <Avatar
              fotoUrl={conversa.outro_foto}
              ehLoja={conversa.outro_eh_loja}
              tamanho={40}
            />
            <View className="flex-1 ml-3">
              <View className="flex-row items-center">
                <Text
                  className="shrink text-sm font-bold text-[#111]"
                  numberOfLines={1}
                >
                  {conversa.outro_nome}
                </Text>
                {conversa.outro_verificado && (
                  <MaterialIcons
                    name="verified"
                    size={12}
                    color="#00995D"
                    style={{ marginLeft: 4 }}
                  />
                )}
              </View>
              <Text className="text-[10px] text-[#6D7A70]">
                {ehComprador ? "Vendedor" : "Interessado"}
              </Text>
            </View>
          </TouchableOpacity>
          {conversa.outro_telefone ? (
            <TouchableOpacity
              className="p-2"
              onPress={() =>
                conversa.outro_whatsapp
                  ? setContatoAberto(true)
                  : ligar(conversa.outro_telefone!)
              }
            >
              {conversa.outro_whatsapp ? (
                <FontAwesome name="whatsapp" size={24} color="#25D366" />
              ) : (
                <MaterialIcons name="phone" size={20} color="#006D43" />
              )}
            </TouchableOpacity>
          ) : null}
        </View>
        <ProdutoChatCard
          titulo={conversa.produto_titulo}
          preco={formatarPreco(conversa.produto_preco)}
          imagem={conversa.produto_imagem}
          aviso={avisoDoProduto}
          onPress={() => {
            if (conversa.produto_pausado && ehComprador) {
              return Alert.alert(
                "Anúncio pausado",
                "O vendedor pausou este anúncio.",
              );
            }
            router.push({
              pathname: "/produto/[id]",
              params: { id: String(conversa.produto_id) },
            });
          }}
        />
        <View className="bg-[#EAF3EE] flex-row items-center mx-4 my-3 px-3 py-2 rounded-xl">
          <MaterialIcons name="security" size={16} color="#006D43" />
          <Text className="flex-1 text-[10px] text-[#006D43] ml-2 leading-tight">
            Negocie com segurança: nunca compartilhe dados importantes no app.
          </Text>
        </View>
        {mensagens.length === 0 ? (
          <View className="flex-1 items-center justify-center px-8">
            <MaterialIcons name="forum" size={40} color="#A0AAB2" />
            <Text className="text-xs text-[#6D7A70] text-center mt-2">
              Envie a primeira mensagem para começar a conversa.
            </Text>
          </View>
        ) : (
          <FlatList
            inverted
            className="flex-1"
            data={maisRecentesPrimeiro}
            keyExtractor={(mensagem) => String(mensagem.id)}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            renderItem={({ item, index }) => {
              const anterior = maisRecentesPrimeiro[index + 1];
              const dia = rotuloDoDia(item.criado_em);
              const enviada = item.remetente_id === usuario.id;
              return (
                <View>
                  {(!anterior || rotuloDoDia(anterior.criado_em) !== dia) && (
                    <View className="self-center bg-[#E8EEF5] px-3 py-1 rounded-full mb-3">
                      <Text className="text-[10px] font-bold text-[#6D7A70]">
                        {dia}
                      </Text>
                    </View>
                  )}
                  {item.tipo === "proposta" && item.proposta_status ? (
                    <PropostaBalao
                      valor={formatarPreco(item.proposta_valor!)}
                      status={item.proposta_status}
                      hora={formatarHora(item.criado_em)}
                      enviada={enviada}
                      podeResponder={
                        !ehComprador && item.proposta_status === "pendente"
                      }
                      ocupado={ocupado}
                      onResponder={(status) => responderProposta(item, status)}
                    />
                  ) : (
                    <MensagemBalao
                      texto={item.texto}
                      hora={formatarHora(item.criado_em)}
                      enviada={enviada}
                      imagem={
                        item.imagem_url
                          ? urlDaImagem(item.imagem_url)
                          : undefined
                      }
                      onAbrirImagem={() =>
                        setImagemAberta(urlDaImagem(item.imagem_url))
                      }
                    />
                  )}
                </View>
              );
            }}
          />
        )}
        {erro ? (
          <Text className="text-[#D32F2F] text-[11px] text-center px-4 py-1">
            {erro}
          </Text>
        ) : null}
        <BarraDigitacaoChat
          texto={texto}
          onMudarTexto={setTexto}
          onEnviar={enviarTexto}
          onImagem={anexarFoto}
          onProposta={podePropor ? abrirProposta : undefined}
          sugestoes={ehComprador ? SUGESTOES_DO_COMPRADOR : []}
          ocupado={ocupado}
        />
      </SafeAreaView>
      <ModalProposta
        visivel={propostaAberta}
        preco={conversa.produto_preco}
        enviando={ocupado}
        onCancelar={() => setPropostaAberta(false)}
        onEnviar={propor}
      />
      {contatoAberto && conversa.outro_telefone ? (
        <OpcoesDeContato
          telefone={conversa.outro_telefone}
          onFechar={() => setContatoAberto(false)}
        />
      ) : null}
      <Modal
        visible={imagemAberta !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setImagemAberta(null)}
      >
        <TouchableOpacity
          className="flex-1 bg-black items-center justify-center"
          activeOpacity={1}
          onPress={() => setImagemAberta(null)}
        >
          {imagemAberta && (
            <Image
              source={{ uri: imagemAberta }}
              style={{ width: "100%", height: "100%" }}
              resizeMode="contain"
            />
          )}
          <View className="absolute top-12 right-5">
            <MaterialIcons name="close" size={28} color="#FFF" />
          </View>
        </TouchableOpacity>
      </Modal>
    </KeyboardAvoidingView>
  );
}

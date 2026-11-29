import { useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { formatarPreco, lerPreco } from "../lib/produtos";

interface ModalPropostaProps {
  visivel: boolean;
  preco: number;
  enviando: boolean;
  onCancelar: () => void;
  onEnviar: (valor: number) => void;
}

export function ModalProposta({
  visivel,
  preco,
  enviando,
  onCancelar,
  onEnviar,
}: ModalPropostaProps) {
  const [texto, setTexto] = useState("");
  const [erro, setErro] = useState("");

  function fechar() {
    setTexto("");
    setErro("");
    onCancelar();
  }

  function confirmar() {
    const valor = lerPreco(texto);
    if (Number.isNaN(valor) || valor <= 0) {
      return setErro("Informe um valor válido.");
    }
    setTexto("");
    setErro("");
    onEnviar(valor);
  }

  return (
    <Modal
      visible={visivel}
      transparent
      animationType="fade"
      onRequestClose={fechar}
    >
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        <View className="flex-1 bg-black/50 justify-center px-6">
          <View className="bg-white rounded-3xl p-5">
            <Text className="text-lg font-black text-[#111]">
              Fazer Proposta
            </Text>
            <Text className="text-xs text-[#6D7A70] mt-1 mb-4">
              Preço anunciado: {formatarPreco(preco)}
            </Text>
            <View className="flex-row items-center bg-[#F2F5F9] rounded-xl px-4 py-3">
              <Text className="text-xl font-bold text-[#00995D] mr-2">R$</Text>
              <TextInput
                className="flex-1 text-2xl font-black text-[#111] p-0"
                placeholder="0,00"
                placeholderTextColor="#A0AAB2"
                keyboardType="numeric"
                value={texto}
                onChangeText={setTexto}
                autoFocus
              />
            </View>
            {erro ? (
              <Text className="text-[#D32F2F] text-xs font-bold mt-2">
                {erro}
              </Text>
            ) : null}
            <View className="flex-row mt-5">
              <TouchableOpacity
                className="flex-1 bg-[#F2F5F9] rounded-full py-3 items-center mr-2"
                onPress={fechar}
              >
                <Text className="text-sm font-bold text-[#6D7A70]">
                  Cancelar
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                className="flex-1 bg-[#006D43] rounded-full py-3 items-center"
                onPress={confirmar}
                disabled={enviando}
              >
                <Text className="text-sm font-bold text-white">Enviar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

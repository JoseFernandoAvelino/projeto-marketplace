import { MaterialIcons } from "@expo/vector-icons";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface BarraDigitacaoChatProps {
  texto: string;
  onMudarTexto: (texto: string) => void;
  onEnviar: () => void;
  onImagem: () => void;
  onProposta?: () => void;
  sugestoes: string[];
  ocupado: boolean;
}

export function BarraDigitacaoChat({
  texto,
  onMudarTexto,
  onEnviar,
  onImagem,
  onProposta,
  sugestoes,
  ocupado,
}: BarraDigitacaoChatProps) {
  const insets = useSafeAreaInsets();
  const podeEnviar = texto.trim().length > 0 && !ocupado;

  return (
    <View
      className="bg-white border-t border-[#F2F5F9]"
      style={{ paddingBottom: Math.max(insets.bottom, 12) }}
    >
      {sugestoes.length > 0 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          className="border-b border-[#F2F5F9]"
          contentContainerStyle={{ paddingHorizontal: 12, paddingVertical: 8 }}
        >
          {sugestoes.map((sugestao) => (
            <TouchableOpacity
              key={sugestao}
              className="bg-[#F2F5F9] px-3 py-1.5 rounded-full mr-2"
              onPress={() => onMudarTexto(sugestao)}
            >
              <Text className="text-[11px] font-bold text-[#0051D5]">
                {sugestao}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}
      <View className="flex-row items-end px-4 pt-3">
        <TouchableOpacity
          className="w-10 h-10 bg-[#F2F5F9] rounded-full items-center justify-center mr-2"
          onPress={onImagem}
          disabled={ocupado}
        >
          <MaterialIcons name="add-photo-alternate" size={20} color="#6D7A70" />
        </TouchableOpacity>
        {onProposta && (
          <TouchableOpacity
            className="w-10 h-10 bg-[#F2F5F9] rounded-full items-center justify-center mr-2"
            onPress={onProposta}
            disabled={ocupado}
          >
            <MaterialIcons name="local-offer" size={18} color="#0051D5" />
          </TouchableOpacity>
        )}
        <View className="flex-1 bg-[#F2F5F9] rounded-3xl px-4 py-2.5 mr-2">
          <TextInput
            className="text-[13px] text-[#111] p-0 max-h-24"
            placeholder="Escreva uma mensagem..."
            placeholderTextColor="#A0AAB2"
            value={texto}
            onChangeText={onMudarTexto}
            maxLength={2000}
            multiline
          />
        </View>
        <TouchableOpacity
          className={`w-11 h-11 rounded-full items-center justify-center shadow-sm ${
            podeEnviar ? "bg-[#00995D]" : "bg-[#A0AAB2]"
          }`}
          onPress={onEnviar}
          disabled={!podeEnviar}
        >
          <MaterialIcons name="send" size={18} color="#FFF" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

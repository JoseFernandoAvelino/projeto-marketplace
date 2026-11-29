import { MaterialIcons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import { Avatar } from "./Avatar";

interface ConversaCardProps {
  nome: string;
  ehLoja: boolean;
  fotoUrl: string;
  verificado: boolean;
  produto: string;
  ultimaMensagem: string;
  tempo: string;
  naoLidas: number;
  onPress: () => void;
}

export function ConversaCard({
  nome,
  ehLoja,
  fotoUrl,
  verificado,
  produto,
  ultimaMensagem,
  tempo,
  naoLidas,
  onPress,
}: ConversaCardProps) {
  const naoLida = naoLidas > 0;

  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-white flex-row items-center px-5 py-4 border-b border-[#F2F5F9]"
      activeOpacity={0.7}
    >
      <Avatar fotoUrl={fotoUrl} ehLoja={ehLoja} tamanho={56} />

      <View className="flex-1 ml-4">
        <View className="flex-row justify-between items-center mb-1">
          <View className="flex-1 flex-row items-center mr-2">
            <Text
              className={`shrink text-base text-[#111] ${naoLida ? "font-black" : "font-bold"}`}
              numberOfLines={1}
            >
              {nome}
            </Text>
            {verificado && (
              <MaterialIcons
                name="verified"
                size={14}
                color="#00995D"
                style={{ marginLeft: 4 }}
              />
            )}
          </View>
          <Text
            className={`text-[10px] ${naoLida ? "font-bold text-[#00995D]" : "text-[#A0AAB2]"}`}
          >
            {tempo}
          </Text>
        </View>
        <Text
          className="text-[10px] font-bold text-[#006D43] mb-0.5 uppercase tracking-wider"
          numberOfLines={1}
        >
          {produto}
        </Text>
        <View className="flex-row items-center">
          <Text
            className={`flex-1 text-[13px] ${naoLida ? "font-bold text-[#111]" : "text-[#6D7A70]"}`}
            numberOfLines={1}
          >
            {ultimaMensagem}
          </Text>
          {naoLida && (
            <View className="min-w-[20px] h-5 px-1.5 ml-2 bg-[#00995D] rounded-full items-center justify-center">
              <Text className="text-[10px] font-bold text-white">
                {naoLidas}
              </Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

import { MaterialIcons } from "@expo/vector-icons";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { urlDaImagem } from "../lib/api";

interface ProdutoChatCardProps {
  titulo: string;
  preco: string;
  imagem?: string | null;
  pausado: boolean;
  onPress: () => void;
}

export function ProdutoChatCard({
  titulo,
  preco,
  imagem,
  pausado,
  onPress,
}: ProdutoChatCardProps) {
  return (
    <TouchableOpacity
      className="bg-white mx-4 mt-3 p-3 rounded-2xl shadow-sm elevation-1 flex-row items-center"
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View className="w-14 h-14 bg-[#E8EEF5] rounded-xl items-center justify-center overflow-hidden">
        {imagem ? (
          <Image
            source={{ uri: urlDaImagem(imagem) }}
            style={{ width: 56, height: 56 }}
            resizeMode="cover"
          />
        ) : (
          <MaterialIcons name="image" size={24} color="#A0AAB2" />
        )}
      </View>
      <View className="flex-1 ml-3">
        <Text className="text-sm font-bold text-[#111]" numberOfLines={1}>
          {titulo}
        </Text>
        <Text className="text-base font-black text-[#00995D] mt-0.5">
          {preco}
        </Text>
        {pausado && (
          <Text className="text-[10px] font-bold text-[#6D7A70] mt-0.5">
            Anúncio pausado
          </Text>
        )}
      </View>
      <MaterialIcons name="chevron-right" size={24} color="#A0AAB2" />
    </TouchableOpacity>
  );
}

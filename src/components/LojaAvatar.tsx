import { MaterialIcons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import { Avatar } from "./Avatar";

interface LojaAvatarProps {
  nome: string;
  fotoUrl: string;
  onPress: () => void;
}

export function LojaAvatar({ nome, fotoUrl, onPress }: LojaAvatarProps) {
  return (
    <TouchableOpacity className="items-center mr-4 w-[72px]" onPress={onPress}>
      <View className="w-16 h-16 rounded-full items-center justify-center border-[3px] border-[#00995D] relative mb-1.5">
        <Avatar fotoUrl={fotoUrl} ehLoja tamanho={58} />
        <View className="absolute bottom-0 right-0 bg-[#00995D] rounded-full p-[2px] border-2 border-white">
          <MaterialIcons name="check" size={12} color="#FFF" />
        </View>
      </View>
      <Text
        className="text-[11px] font-bold text-[#111] text-center"
        numberOfLines={2}
      >
        {nome}
      </Text>
    </TouchableOpacity>
  );
}

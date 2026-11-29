import { ReactNode } from "react";
import { Text, TouchableOpacity } from "react-native";

interface OpcaoDaFolhaProps {
  titulo: string;
  icone: ReactNode;
  cor?: string;
  onPress: () => void;
}

export function OpcaoDaFolha({
  titulo,
  icone,
  cor = "#111",
  onPress,
}: OpcaoDaFolhaProps) {
  return (
    <TouchableOpacity
      className="flex-row items-center py-4 border-b border-[#F2F5F9]"
      onPress={onPress}
    >
      {icone}
      <Text className="text-sm font-bold ml-3" style={{ color: cor }}>
        {titulo}
      </Text>
    </TouchableOpacity>
  );
}

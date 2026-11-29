import { MaterialIcons } from "@expo/vector-icons";
import { Text, View } from "react-native";

interface SeloVerificadoProps {
  ehLoja?: boolean;
}

export function SeloVerificado({ ehLoja }: SeloVerificadoProps) {
  return (
    <View className="flex-row items-center bg-[#EAF3EE] px-2 py-1 rounded-full">
      <MaterialIcons name="verified" size={12} color="#00995D" />
      <Text className="text-[10px] font-bold text-[#00995D] ml-1">
        {ehLoja ? "Loja Verificada" : "Vendedor Verificado"}
      </Text>
    </View>
  );
}

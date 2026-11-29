import { MaterialIcons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import { Vendedor } from "../lib/vendedores";
import { Avatar } from "./Avatar";
import { SeloVerificado } from "./SeloVerificado";

interface VendedorCardProps {
  nome?: string;
  ehLoja?: boolean;
  vendedor?: Vendedor | null;
  onPress?: () => void;
}

export function VendedorCard({
  nome = "Vendedor",
  ehLoja,
  vendedor,
  onPress,
}: VendedorCardProps) {
  return (
    <View className="bg-white rounded-2xl mx-5 mt-4 p-4 shadow-sm elevation-1">
      <View className="flex-row justify-between items-center mb-4">
        <Text className="text-xs font-bold text-[#6D7A70] uppercase tracking-wider">
          {ehLoja ? "Loja" : "Vendedor"}
        </Text>
        {vendedor?.verificado && <SeloVerificado ehLoja={ehLoja} />}
      </View>

      <TouchableOpacity className="flex-row items-center" onPress={onPress}>
        <Avatar fotoUrl={vendedor?.foto_url} ehLoja={ehLoja} tamanho={48} />
        <View className="ml-3 flex-1">
          <Text className="text-base font-bold text-[#111]">{nome}</Text>
          <Text className="text-[11px] font-bold text-[#0051D5] mt-1">
            Ver todos os produtos
          </Text>
        </View>
        <MaterialIcons name="chevron-right" size={24} color="#A0AAB2" />
      </TouchableOpacity>
    </View>
  );
}

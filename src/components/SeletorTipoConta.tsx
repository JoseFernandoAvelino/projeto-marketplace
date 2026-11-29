import { MaterialIcons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";

export type TipoConta = "cliente" | "loja";

const OPCOES: {
  tipo: TipoConta;
  titulo: string;
  icone: keyof typeof MaterialIcons.glyphMap;
}[] = [
  { tipo: "cliente", titulo: "Cliente", icone: "person" },
  { tipo: "loja", titulo: "Loja", icone: "storefront" },
];

interface SeletorTipoContaProps {
  tipo: TipoConta;
  onTrocar: (tipo: TipoConta) => void;
}

export function SeletorTipoConta({ tipo, onTrocar }: SeletorTipoContaProps) {
  return (
    <View className="flex-row bg-[#F2F5F9] rounded-full p-1 mb-6">
      {OPCOES.map((opcao) => {
        const ativo = opcao.tipo === tipo;
        return (
          <TouchableOpacity
            key={opcao.tipo}
            className={`flex-1 flex-row items-center justify-center py-2.5 rounded-full ${
              ativo ? "bg-[#006D43]" : "bg-transparent"
            }`}
            onPress={() => onTrocar(opcao.tipo)}
          >
            <MaterialIcons
              name={opcao.icone}
              size={16}
              color={ativo ? "#FFF" : "#6D7A70"}
            />
            <Text
              className={`text-xs font-bold ml-2 ${
                ativo ? "text-white" : "text-[#6D7A70]"
              }`}
            >
              {opcao.titulo}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

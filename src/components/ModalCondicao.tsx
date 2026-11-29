import { MaterialIcons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import { CONDICOES } from "../lib/produtos";
import { Botao } from "./Botao";
import { FolhaInferior } from "./FolhaInferior";

interface ModalCondicaoProps {
  selecionadas: string[];
  onMudar: (condicoes: string[]) => void;
  onFechar: () => void;
}

export function ModalCondicao({
  selecionadas,
  onMudar,
  onFechar,
}: ModalCondicaoProps) {
  function alternar(condicao: string) {
    onMudar(
      selecionadas.includes(condicao)
        ? selecionadas.filter((item) => item !== condicao)
        : [...selecionadas, condicao],
    );
  }

  return (
    <FolhaInferior titulo="Condição do produto" onFechar={onFechar}>
      {CONDICOES.map((condicao) => {
        const marcada = selecionadas.includes(condicao);
        return (
          <TouchableOpacity
            key={condicao}
            className="flex-row items-center py-3.5 border-b border-[#F2F5F9]"
            onPress={() => alternar(condicao)}
          >
            <MaterialIcons
              name={marcada ? "check-box" : "check-box-outline-blank"}
              size={22}
              color={marcada ? "#006D43" : "#A0AAB2"}
            />
            <Text className="text-sm font-bold text-[#111] ml-3">
              {condicao}
            </Text>
          </TouchableOpacity>
        );
      })}
      <View className="mt-5">
        <Botao titulo="Concluir" icone="check" onPress={onFechar} />
      </View>
    </FolhaInferior>
  );
}

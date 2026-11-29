import { Text, TouchableOpacity, View } from "react-native";

const SITUACOES = {
  pendente: { rotulo: "Aguardando resposta", fundo: "bg-[#0051D5]" },
  aceita: { rotulo: "Aceita", fundo: "bg-[#006D43]" },
  recusada: { rotulo: "Recusada", fundo: "bg-[#6D7A70]" },
};

interface PropostaBalaoProps {
  valor: string;
  status: keyof typeof SITUACOES;
  hora: string;
  enviada: boolean;
  podeResponder: boolean;
  ocupado: boolean;
  onResponder: (resposta: "aceita" | "recusada") => void;
}

export function PropostaBalao({
  valor,
  status,
  hora,
  enviada,
  podeResponder,
  ocupado,
  onResponder,
}: PropostaBalaoProps) {
  const situacao = SITUACOES[status];

  return (
    <View
      className={`${situacao.fundo} rounded-2xl p-4 mb-3 mx-4 w-[80%] shadow-md elevation-2 ${
        enviada ? "self-end" : "self-start"
      }`}
    >
      <View className="flex-row justify-between items-center mb-2">
        <Text className="text-xs font-black text-white tracking-widest">
          PROPOSTA
        </Text>
        <View className="bg-white/20 px-2 py-1 rounded-full">
          <Text className="text-[9px] font-bold text-white">
            {situacao.rotulo}
          </Text>
        </View>
      </View>
      <Text className="text-2xl font-black text-white">{valor}</Text>
      {podeResponder && (
        <View className="flex-row mt-3">
          <TouchableOpacity
            className="flex-1 bg-white/20 rounded-full py-2.5 items-center mr-2"
            onPress={() => onResponder("recusada")}
            disabled={ocupado}
          >
            <Text className="text-xs font-bold text-white">Recusar</Text>
          </TouchableOpacity>
          <TouchableOpacity
            className="flex-1 bg-white rounded-full py-2.5 items-center"
            onPress={() => onResponder("aceita")}
            disabled={ocupado}
          >
            <Text className="text-xs font-bold text-[#006D43]">Aceitar</Text>
          </TouchableOpacity>
        </View>
      )}
      <Text className="text-[10px] text-white/80 self-end mt-2">{hora}</Text>
    </View>
  );
}

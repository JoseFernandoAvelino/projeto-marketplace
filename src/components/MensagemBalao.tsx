import { Image, Text, TouchableOpacity, View } from "react-native";

interface MensagemBalaoProps {
  texto: string;
  hora: string;
  enviada?: boolean;
  imagem?: string;
  onAbrirImagem?: () => void;
}

export function MensagemBalao({
  texto,
  hora,
  enviada,
  imagem,
  onAbrirImagem,
}: MensagemBalaoProps) {
  const alinhamento = enviada
    ? "self-end bg-[#006D43] rounded-tl-2xl rounded-bl-2xl rounded-br-2xl"
    : "self-start bg-white shadow-sm elevation-1 rounded-tr-2xl rounded-bl-2xl rounded-br-2xl";
  const corTexto = enviada ? "text-white" : "text-[#111]";
  const corHora = enviada ? "text-[#A3E0B5]" : "text-[#A0AAB2]";

  return (
    <View className={`max-w-[80%] p-3 mb-3 mx-4 ${alinhamento}`}>
      {imagem ? (
        <TouchableOpacity onPress={onAbrirImagem} activeOpacity={0.85}>
          <Image
            source={{ uri: imagem }}
            style={{ width: 210, height: 210, borderRadius: 12 }}
            resizeMode="cover"
          />
        </TouchableOpacity>
      ) : (
        <Text className={`text-[13px] leading-relaxed ${corTexto}`}>
          {texto}
        </Text>
      )}

      <Text className={`text-[10px] self-end mt-1 ${corHora}`}>{hora}</Text>
    </View>
  );
}

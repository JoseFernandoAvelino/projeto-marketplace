import { MaterialIcons } from "@expo/vector-icons";
import { Image, View } from "react-native";
import { urlDaImagem } from "../lib/api";

interface AvatarProps {
  fotoUrl?: string | null;
  ehLoja?: boolean;
  tamanho: number;
}

export function Avatar({ fotoUrl, ehLoja, tamanho }: AvatarProps) {
  return (
    <View
      className="bg-[#E8EEF5] items-center justify-center overflow-hidden"
      style={{ width: tamanho, height: tamanho, borderRadius: tamanho / 2 }}
    >
      {fotoUrl ? (
        <Image
          source={{ uri: urlDaImagem(fotoUrl) }}
          style={{ width: tamanho, height: tamanho }}
          resizeMode="cover"
        />
      ) : (
        <MaterialIcons
          name={ehLoja ? "storefront" : "person"}
          size={Math.round(tamanho * 0.5)}
          color={ehLoja ? "#006D43" : "#A0AAB2"}
        />
      )}
    </View>
  );
}

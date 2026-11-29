import { MaterialIcons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import { useFavorito } from "../lib/favoritos";
import { Produto } from "../lib/produtos";
import { usuarioAtual } from "../lib/sessao";

interface BotaoFavoritoProps {
  produto: Produto;
  grande?: boolean;
}

export function BotaoFavorito({ produto, grande }: BotaoFavoritoProps) {
  const { favoritado, total, alternar } = useFavorito(produto);
  const ehDono = usuarioAtual()?.id === produto.vendedor_id;
  const formato = `flex-row items-center justify-center bg-white/90 rounded-full shadow-sm ${
    grande ? "h-10 min-w-[40px] px-2.5" : "h-7 min-w-[28px] px-1.5"
  }`;

  if (ehDono && total === 0) return null;

  const conteudo = (
    <>
      <MaterialIcons
        name={favoritado || ehDono ? "favorite" : "favorite-border"}
        size={grande ? 20 : 14}
        color={favoritado ? "#DC2626" : ehDono ? "#A0AAB2" : "#555"}
      />
      {total > 0 && (
        <Text
          className={`font-bold text-[#111] ml-1 ${grande ? "text-xs" : "text-[10px]"}`}
        >
          {total}
        </Text>
      )}
    </>
  );

  if (ehDono) return <View className={formato}>{conteudo}</View>;

  return (
    <TouchableOpacity className={formato} onPress={alternar} hitSlop={8}>
      {conteudo}
    </TouchableOpacity>
  );
}

import { MaterialIcons } from "@expo/vector-icons";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { urlDaImagem } from "../lib/api";
import {
  formatarPreco,
  Produto,
  rotuloDeVenda,
  tempoDesde,
} from "../lib/produtos";
import { BotaoFavorito } from "./BotaoFavorito";

interface ProdutoCardProps {
  produto: Produto;
  posicao?: number;
  onPress?: () => void;
}

export function ProdutoCard({ produto, posicao, onPress }: ProdutoCardProps) {
  const imagem = produto.imagens[0];
  const rotulo = rotuloDeVenda(produto);

  return (
    <TouchableOpacity
      onPress={onPress}
      className={`w-[48%] bg-white rounded-2xl mb-4 shadow-sm elevation-1 overflow-hidden border-2 ${
        produto.destacado ? "border-[#F59E0B]" : "border-transparent"
      }`}
      activeOpacity={0.8}
    >
      <View className="relative w-full h-36 bg-[#F2F5F9] items-center justify-center">
        {imagem ? (
          <Image
            source={{ uri: urlDaImagem(imagem) }}
            className="w-full h-full"
            resizeMode="cover"
          />
        ) : (
          <MaterialIcons name="image" size={40} color="#A0AAB2" />
        )}
        {rotulo && (
          <View className="absolute inset-0 bg-black/50 items-center justify-center">
            <Text className="text-sm font-black text-white uppercase tracking-wider">
              {rotulo}
            </Text>
          </View>
        )}
        <View className="absolute top-2 left-2 px-2 py-1 rounded-md bg-[#006D43]">
          <Text className="text-[9px] font-bold text-white uppercase">
            {posicao ? `${posicao}º • ${produto.condicao}` : produto.condicao}
          </Text>
        </View>
        <View className="absolute top-2 right-2">
          <BotaoFavorito produto={produto} />
        </View>
        {produto.destacado && (
          <View className="absolute bottom-2 left-2 flex-row items-center bg-[#F59E0B] px-2 py-1 rounded-md">
            <MaterialIcons name="star" size={10} color="#FFF" />
            <Text className="text-[9px] font-bold text-white uppercase ml-1">
              Destaque
            </Text>
          </View>
        )}
      </View>
      <View className="p-3">
        <Text className="text-base font-black text-[#006D43] mb-1">
          {formatarPreco(produto.preco)}
        </Text>
        <Text
          className="text-xs text-[#111] font-semibold mb-2"
          numberOfLines={1}
        >
          {produto.titulo}
        </Text>
        <View className="flex-row items-center mb-1">
          <MaterialIcons name="location-on" size={12} color="#A0AAB2" />
          <Text className="text-[10px] text-[#6D7A70] ml-1" numberOfLines={1}>
            {produto.localizacao || "Local não informado"}
          </Text>
        </View>
        <Text className="text-[10px] text-[#A0AAB2] ml-4">
          {tempoDesde(produto.criado_em)}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

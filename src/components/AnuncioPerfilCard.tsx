import { MaterialIcons } from "@expo/vector-icons";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { urlDaImagem } from "../lib/api";
import { formatarPreco, Produto, rotuloDeVenda } from "../lib/produtos";

interface AnuncioPerfilCardProps {
  produto: Produto;
  ocupado?: boolean;
  onPress: () => void;
  onEditar: () => void;
  onAlternarPausa: () => void;
  onAlternarVenda: () => void;
  onDestacar: () => void;
  onExcluir: () => void;
}

interface AcaoProps {
  titulo: string;
  icone: keyof typeof MaterialIcons.glyphMap;
  cor: string;
  desativada?: boolean;
  onPress: () => void;
}

function Acao({ titulo, icone, cor, desativada, onPress }: AcaoProps) {
  return (
    <TouchableOpacity
      className="flex-1 items-center justify-center py-1"
      onPress={onPress}
      disabled={desativada}
    >
      <MaterialIcons name={icone} size={18} color={cor} />
      <Text
        className="text-[10px] font-bold mt-0.5"
        style={{ color: cor }}
        numberOfLines={1}
      >
        {titulo}
      </Text>
    </TouchableOpacity>
  );
}

export function AnuncioPerfilCard({
  produto,
  ocupado,
  onPress,
  onEditar,
  onAlternarPausa,
  onAlternarVenda,
  onDestacar,
  onExcluir,
}: AnuncioPerfilCardProps) {
  const imagem = produto.imagens?.[0];
  const rotulo = rotuloDeVenda(produto);
  const situacao = rotulo ?? (produto.pausado ? "Pausado" : "Ativo");
  const ativo = !produto.vendido && !produto.pausado;

  return (
    <View className="bg-white rounded-2xl mb-4 border border-[#F2F5F9] shadow-sm elevation-1 overflow-hidden">
      <TouchableOpacity
        className="flex-row p-3"
        onPress={onPress}
        activeOpacity={0.8}
      >
        <View className="w-20 h-20 bg-[#E8EEF5] rounded-xl items-center justify-center overflow-hidden">
          {imagem ? (
            <Image
              source={{ uri: urlDaImagem(imagem) }}
              className="w-full h-full"
              resizeMode="cover"
            />
          ) : (
            <MaterialIcons name="image" size={28} color="#A0AAB2" />
          )}
        </View>
        <View className="flex-1 ml-3 justify-between py-1">
          <View className="flex-row justify-between items-start">
            <View className="flex-row items-center">
              <View
                className={`px-1.5 py-0.5 rounded flex-row items-center ${
                  ativo ? "bg-[#EAF3EE]" : "bg-[#F2F5F9]"
                }`}
              >
                <View
                  className={`w-1.5 h-1.5 rounded-full mr-1 ${
                    ativo ? "bg-[#00995D]" : "bg-[#6D7A70]"
                  }`}
                />
                <Text
                  className={`text-[9px] font-bold uppercase ${
                    ativo ? "text-[#00995D]" : "text-[#6D7A70]"
                  }`}
                >
                  {situacao}
                </Text>
              </View>
              {produto.tem_estoque && !produto.vendido && (
                <Text className="text-[9px] font-bold text-[#0051D5] uppercase ml-2">
                  Em estoque
                </Text>
              )}
            </View>
            <View className="flex-row items-center">
              <MaterialIcons name="favorite" size={12} color="#DC2626" />
              <Text className="text-[10px] text-[#6D7A70] ml-1">
                {produto.total_favoritos}
              </Text>
            </View>
          </View>
          <Text className="text-sm font-bold text-[#111]" numberOfLines={1}>
            {produto.titulo}
          </Text>
          <View className="flex-row justify-between items-end">
            <Text className="text-base font-black text-[#00995D]">
              {formatarPreco(produto.preco)}
            </Text>
            <Text className="text-[10px] text-[#6D7A70]">
              {produto.localizacao}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
      {produto.destacado && !produto.vendido ? (
        <View className="flex-row items-center justify-center bg-[#FEF3C7] py-1.5">
          <MaterialIcons name="star" size={12} color="#F59E0B" />
          <Text className="text-[10px] font-bold text-[#B45309] ml-1">
            Em destaque
          </Text>
        </View>
      ) : null}
      <View className="flex-row border-t border-[#F2F5F9] px-2 py-2">
        <Acao titulo="Editar" icone="edit" cor="#0051D5" onPress={onEditar} />
        {!produto.vendido && (
          <Acao
            titulo={produto.pausado ? "Reativar" : "Pausar"}
            icone={
              produto.pausado ? "play-circle-outline" : "pause-circle-outline"
            }
            cor="#6D7A70"
            desativada={ocupado}
            onPress={onAlternarPausa}
          />
        )}
        <Acao
          titulo={
            produto.vendido
              ? produto.tem_estoque
                ? "Repor"
                : "Disponibilizar"
              : produto.tem_estoque
                ? "Esgotado"
                : "Vendido"
          }
          icone={produto.vendido ? "replay" : "sell"}
          cor="#006D43"
          desativada={ocupado}
          onPress={onAlternarVenda}
        />
        {!produto.vendido && (
          <Acao
            titulo="Destacar"
            icone="rocket-launch"
            cor="#F59E0B"
            onPress={onDestacar}
          />
        )}
        <Acao
          titulo="Excluir"
          icone="delete-outline"
          cor="#DC2626"
          onPress={onExcluir}
        />
      </View>
    </View>
  );
}

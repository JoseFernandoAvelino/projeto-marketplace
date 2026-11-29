import { MaterialIcons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { ActivityIndicator, Alert, TouchableOpacity, View } from "react-native";
import { enviarFotoDePerfil, removerFotoDePerfil } from "../lib/conta";
import { Usuario } from "../lib/sessao";
import { Avatar } from "./Avatar";
import { FolhaInferior } from "./FolhaInferior";
import { OpcaoDaFolha } from "./OpcaoDaFolha";

const OPCOES_DE_FOTO: ImagePicker.ImagePickerOptions = {
  mediaTypes: ["images"],
  allowsEditing: true,
  aspect: [1, 1],
  quality: 0.7,
};

interface FotoDePerfilProps {
  usuario: Usuario;
}

export function FotoDePerfil({ usuario }: FotoDePerfilProps) {
  const [aberto, setAberto] = useState(false);
  const [enviando, setEnviando] = useState(false);

  async function executar(acao: () => Promise<unknown>) {
    setEnviando(true);
    try {
      await acao();
    } catch (e) {
      Alert.alert(
        "Erro",
        e instanceof Error ? e.message : "Não foi possível alterar a foto.",
      );
    } finally {
      setEnviando(false);
    }
  }

  async function escolher(origem: "camera" | "galeria") {
    if (origem === "camera") {
      const permissao = await ImagePicker.requestCameraPermissionsAsync();
      if (permissao.status !== "granted") {
        return Alert.alert(
          "Permissão Necessária",
          "Precisamos de acesso à câmera para tirar fotos.",
        );
      }
    }
    const resultado =
      origem === "camera"
        ? await ImagePicker.launchCameraAsync(OPCOES_DE_FOTO)
        : await ImagePicker.launchImageLibraryAsync(OPCOES_DE_FOTO);

    setAberto(false);
    if (!resultado.canceled) {
      await executar(() =>
        enviarFotoDePerfil(usuario.id, resultado.assets[0].uri),
      );
    }
  }

  function remover() {
    setAberto(false);
    executar(() => removerFotoDePerfil(usuario.id));
  }

  return (
    <View className="relative">
      <View className="rounded-full border-4 border-white shadow-sm elevation-2">
        <Avatar
          fotoUrl={usuario.foto_url}
          ehLoja={usuario.tipo === "loja"}
          tamanho={96}
        />
      </View>
      {enviando && (
        <View className="absolute inset-1 rounded-full bg-black/40 items-center justify-center">
          <ActivityIndicator color="#FFF" />
        </View>
      )}
      <TouchableOpacity
        className="absolute top-0 right-0 bg-white p-1.5 rounded-full shadow-sm elevation-3"
        onPress={() => setAberto(true)}
        disabled={enviando}
        accessibilityLabel="Alterar foto de perfil"
      >
        <MaterialIcons name="photo-camera" size={16} color="#0051D5" />
      </TouchableOpacity>
      {usuario.verificado && (
        <View className="absolute bottom-0 right-2 bg-white rounded-full p-0.5 shadow-sm elevation-3">
          <MaterialIcons name="verified" size={20} color="#00995D" />
        </View>
      )}
      {aberto && (
        <FolhaInferior titulo="Foto de Perfil" onFechar={() => setAberto(false)}>
          <OpcaoDaFolha
            titulo="Tirar Foto"
            icone={
              <MaterialIcons name="photo-camera" size={22} color="#111" />
            }
            onPress={() => escolher("camera")}
          />
          <OpcaoDaFolha
            titulo="Escolher da Galeria"
            icone={
              <MaterialIcons name="photo-library" size={22} color="#111" />
            }
            onPress={() => escolher("galeria")}
          />
          {usuario.foto_url ? (
            <OpcaoDaFolha
              titulo="Remover Foto"
              icone={
                <MaterialIcons
                  name="delete-outline"
                  size={22}
                  color="#D32F2F"
                />
              }
              cor="#D32F2F"
              onPress={remover}
            />
          ) : null}
        </FolhaInferior>
      )}
    </View>
  );
}

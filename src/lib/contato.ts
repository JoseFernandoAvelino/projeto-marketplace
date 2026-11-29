import { Alert, Linking } from "react-native";

const CODIGO_DO_BRASIL = "55";

export function ligar(telefone: string) {
  Linking.openURL(`tel:${telefone}`).catch(() =>
    Alert.alert("Erro", "Não foi possível abrir o telefone."),
  );
}

export function abrirWhatsApp(telefone: string) {
  Linking.openURL(`https://wa.me/${CODIGO_DO_BRASIL}${telefone}`).catch(() =>
    Alert.alert("Erro", "Não foi possível abrir o WhatsApp."),
  );
}

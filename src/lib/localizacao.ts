import * as Location from "expo-location";
import { Alert, Linking } from "react-native";

export interface Endereco {
  cidade: string;
  estado: string;
}

const SIGLAS: Record<string, string> = {
  acre: "AC",
  alagoas: "AL",
  amapa: "AP",
  amazonas: "AM",
  bahia: "BA",
  ceara: "CE",
  "distrito federal": "DF",
  "espirito santo": "ES",
  goias: "GO",
  maranhao: "MA",
  "mato grosso": "MT",
  "mato grosso do sul": "MS",
  "minas gerais": "MG",
  para: "PA",
  paraiba: "PB",
  parana: "PR",
  pernambuco: "PE",
  piaui: "PI",
  "rio de janeiro": "RJ",
  "rio grande do norte": "RN",
  "rio grande do sul": "RS",
  rondonia: "RO",
  roraima: "RR",
  "santa catarina": "SC",
  "sao paulo": "SP",
  sergipe: "SE",
  tocantins: "TO",
};

function siglaDoEstado(regiao: string) {
  const texto = regiao.trim();
  if (texto.length === 2) return texto.toUpperCase();
  const semAcentos = texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
  return SIGLAS[semAcentos] ?? "";
}

export async function obterEnderecoAtual(): Promise<Endereco> {
  const permissao = await Location.requestForegroundPermissionsAsync();
  if (!permissao.granted) {
    throw new Error("Permita o acesso à localização para usar este recurso.");
  }

  let resultado: Location.LocationGeocodedAddress | undefined;
  try {
    const posicao = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });
    [resultado] = await Location.reverseGeocodeAsync(posicao.coords);
  } catch {
    throw new Error(
      "Não foi possível obter sua localização. Verifique se o GPS e a internet estão ligados.",
    );
  }

  const cidade = resultado?.city || resultado?.subregion;
  if (!resultado || !cidade) {
    throw new Error("Não foi possível identificar sua cidade.");
  }

  return {
    cidade: cidade.slice(0, 55),
    estado: siglaDoEstado(resultado.region ?? ""),
  };
}

export function abrirNoMapa(local: string) {
  const busca = encodeURIComponent(local);
  const abrir = (url: string) =>
    Linking.openURL(url).catch(() =>
      Alert.alert("Erro", "Não foi possível abrir o mapa."),
    );

  Alert.alert("Abrir localização", local, [
    { text: "Cancelar", style: "cancel" },
    {
      text: "Waze",
      onPress: () => abrir(`https://waze.com/ul?q=${busca}`),
    },
    {
      text: "Google Maps",
      onPress: () =>
        abrir(`https://www.google.com/maps/search/?api=1&query=${busca}`),
    },
  ]);
}

import { FontAwesome, MaterialIcons } from "@expo/vector-icons";
import { abrirWhatsApp, ligar } from "../lib/contato";
import { mascaraTelefone } from "../lib/mascaras";
import { FolhaInferior } from "./FolhaInferior";
import { OpcaoDaFolha } from "./OpcaoDaFolha";

interface OpcoesDeContatoProps {
  telefone: string;
  onFechar: () => void;
}

export function OpcoesDeContato({ telefone, onFechar }: OpcoesDeContatoProps) {
  function escolher(acao: (telefone: string) => void) {
    onFechar();
    acao(telefone);
  }

  return (
    <FolhaInferior titulo={mascaraTelefone(telefone)} onFechar={onFechar}>
      <OpcaoDaFolha
        titulo="Conversar no WhatsApp"
        icone={<FontAwesome name="whatsapp" size={24} color="#25D366" />}
        onPress={() => escolher(abrirWhatsApp)}
      />
      <OpcaoDaFolha
        titulo="Ligar"
        icone={<MaterialIcons name="phone" size={22} color="#006D43" />}
        onPress={() => escolher(ligar)}
      />
    </FolhaInferior>
  );
}

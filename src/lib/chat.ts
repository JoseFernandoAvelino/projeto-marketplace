import * as FileSystem from "expo-file-system/legacy";
import { FileSystemUploadType } from "expo-file-system/legacy";
import { api, API_URL } from "./api";

export interface Conversa {
  id: number;
  produto_id: number;
  comprador_id: number;
  vendedor_id: number;
  produto_titulo: string;
  produto_preco: number;
  produto_imagem: string | null;
  produto_pausado: boolean;
  produto_vendido: boolean;
  produto_tem_estoque: boolean;
  produto_aceita_proposta: boolean;
  outro_id: number;
  outro_nome: string;
  outro_eh_loja: boolean;
  outro_foto: string;
  outro_verificado: boolean;
  outro_telefone: string | null;
  outro_whatsapp: boolean;
  ultima_mensagem: string | null;
  ultima_mensagem_tipo: Mensagem["tipo"] | null;
  ultima_mensagem_em: string | null;
  ultima_mensagem_remetente_id: number | null;
  nao_lidas: number;
}

export interface Mensagem {
  id: number;
  conversa_id: number;
  remetente_id: number;
  texto: string;
  tipo: "texto" | "imagem" | "proposta";
  imagem_url: string;
  proposta_id: number | null;
  proposta_valor: number | null;
  proposta_status: "pendente" | "aceita" | "recusada" | null;
  criado_em: string;
}

export function listarConversas(usuarioId: number) {
  return api<Conversa[]>(`/conversas?usuario_id=${usuarioId}`);
}

export function enviarProposta(
  usuarioId: number,
  produtoId: number,
  valor: number,
) {
  return api<{ conversa_id: number }>("/propostas", {
    metodo: "POST",
    corpo: { usuario_id: usuarioId, produto_id: produtoId, valor },
  });
}

export async function enviarImagem(
  conversaId: number,
  usuarioId: number,
  uri: string,
) {
  const resposta = await FileSystem.uploadAsync(
    `${API_URL}/conversas/${conversaId}/imagens`,
    uri,
    {
      fieldName: "file",
      httpMethod: "POST",
      uploadType: FileSystemUploadType.MULTIPART,
      parameters: { usuario_id: String(usuarioId) },
    },
  );

  if (resposta.status !== 201) {
    throw new Error("Não foi possível enviar a imagem.");
  }
}

function lerData(data: string) {
  const emMilissegundos = data.replace(/(\.\d{3})\d+/, "$1");
  return new Date(
    /[zZ]|[+-]\d\d:\d\d$/.test(emMilissegundos)
      ? emMilissegundos
      : emMilissegundos + "Z",
  );
}

function doisDigitos(numero: number) {
  return String(numero).padStart(2, "0");
}

export function formatarHora(data: string) {
  const quando = lerData(data);
  return `${doisDigitos(quando.getHours())}:${doisDigitos(quando.getMinutes())}`;
}

export function rotuloDoDia(data: string) {
  const quando = lerData(data);
  const ontem = new Date();
  ontem.setDate(ontem.getDate() - 1);
  if (quando.toDateString() === new Date().toDateString()) return "Hoje";
  if (quando.toDateString() === ontem.toDateString()) return "Ontem";
  return `${doisDigitos(quando.getDate())}/${doisDigitos(quando.getMonth() + 1)}/${quando.getFullYear()}`;
}

export function momentoNaLista(data: string) {
  const dia = rotuloDoDia(data);
  if (dia === "Hoje") return formatarHora(data);
  return dia === "Ontem" ? dia : dia.slice(0, 5);
}

import * as FileSystem from "expo-file-system/legacy";
import { FileSystemUploadType } from "expo-file-system/legacy";
import { api, API_URL } from "./api";
import { atualizarUsuario, Usuario } from "./sessao";

export interface Conta extends Required<Usuario> {
  documento: string;
}

export async function buscarConta(usuarioId: number) {
  const conta = await api<Conta>(`/usuarios/${usuarioId}/conta`);
  atualizarUsuario(conta);
  return conta;
}

export async function salvarDados(
  usuarioId: number,
  dados: {
    nome: string;
    email: string;
    cidade: string;
    estado: string;
    telefone: string;
    whatsapp: boolean;
    senha_atual: string;
  },
) {
  const conta = await api<Conta>(`/usuarios/${usuarioId}`, {
    metodo: "PUT",
    corpo: dados,
  });
  atualizarUsuario(conta);
  return conta;
}

export function trocarSenha(
  usuarioId: number,
  senhaAtual: string,
  novaSenha: string,
) {
  return api(`/usuarios/${usuarioId}/senha`, {
    metodo: "PUT",
    corpo: { senha_atual: senhaAtual, nova_senha: novaSenha },
  });
}

export async function enviarFotoDePerfil(usuarioId: number, uri: string) {
  const resposta = await FileSystem.uploadAsync(
    `${API_URL}/usuarios/${usuarioId}/foto`,
    uri,
    {
      fieldName: "file",
      httpMethod: "POST",
      uploadType: FileSystemUploadType.MULTIPART,
    },
  );

  if (resposta.status !== 200) {
    throw new Error("Não foi possível enviar a foto.");
  }
  atualizarUsuario(JSON.parse(resposta.body) as Conta);
}

export async function removerFotoDePerfil(usuarioId: number) {
  atualizarUsuario(
    await api<Conta>(`/usuarios/${usuarioId}/foto`, { metodo: "DELETE" }),
  );
}

export async function verificarConta(usuarioId: number) {
  atualizarUsuario(
    await api<Conta>(`/usuarios/${usuarioId}/verificacao`, { metodo: "POST" }),
  );
}

from fastapi import APIRouter, File, Form, UploadFile

from app.schemas.conversa_schema import AbrirConversa, NovaMensagem
from app.use_cases import conversas

router = APIRouter(tags=["Conversas e mensagens"])


@router.get("/conversas")
def listar_conversas(usuario_id: int):
    return conversas.listar_conversas.executar(usuario_id)


@router.post("/conversas")
def iniciar_conversa(dados: AbrirConversa):
    return conversas.iniciar_conversa.executar(dados.produto_id, dados.usuario_id)


@router.get("/conversas/{conversa_id}")
def ver_conversa(conversa_id: int, usuario_id: int):
    return conversas.ver_conversa.executar(conversa_id, usuario_id)


@router.get("/conversas/{conversa_id}/mensagens")
def listar_mensagens(conversa_id: int, usuario_id: int):
    return conversas.listar_mensagens.executar(conversa_id, usuario_id)


@router.post("/conversas/{conversa_id}/mensagens", status_code=201)
def enviar_mensagem(conversa_id: int, dados: NovaMensagem):
    return conversas.enviar_mensagem.executar(conversa_id, dados.usuario_id, dados.texto)


@router.post("/conversas/{conversa_id}/imagens", status_code=201)
def enviar_imagem(conversa_id: int, usuario_id: int = Form(...), file: UploadFile = File(...)):
    return conversas.enviar_imagem.executar(conversa_id, usuario_id, file.filename, file.file)

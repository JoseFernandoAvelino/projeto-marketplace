import os

from app.exceptions import DadosInvalidos
from app.models import mensagem_model
from app.use_cases.conversas import conversa_do_participante
from app.use_cases.fotos import enviar_foto

EXTENSOES_ACEITAS = {".jpg", ".jpeg", ".png", ".webp", ".gif", ".heic"}


def executar(conversa_id, usuario_id, nome_original, conteudo):
    conversa_do_participante.buscar(conversa_id, usuario_id)
    extensao = os.path.splitext(nome_original or "")[1].lower()
    if extensao not in EXTENSOES_ACEITAS:
        raise DadosInvalidos("Envie apenas imagens.")

    foto = enviar_foto.executar(nome_original.lower(), conteudo)
    return mensagem_model.criar_imagem(conversa_id, usuario_id, foto["url"])

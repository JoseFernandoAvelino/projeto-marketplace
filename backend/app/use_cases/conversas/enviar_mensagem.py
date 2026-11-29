from app.exceptions import NaoEncontrado
from app.models import conversa_model, mensagem_model


def executar(conversa_id, usuario_id, texto):
    if not conversa_model.buscar_por_id(conversa_id):
        raise NaoEncontrado("Conversa não encontrada.")

    return mensagem_model.criar(conversa_id, usuario_id, texto)

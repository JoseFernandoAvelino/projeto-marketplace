from app.exceptions import NaoEncontrado, SemPermissao
from app.models import conversa_model


def buscar(conversa_id, usuario_id):
    conversa = conversa_model.buscar_por_id(conversa_id)

    if not conversa:
        raise NaoEncontrado("Conversa não encontrada.")
    if usuario_id not in (conversa["comprador_id"], conversa["vendedor_id"]):
        raise SemPermissao("Você não participa desta conversa.")

    return conversa

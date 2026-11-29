from app.exceptions import NaoEncontrado
from app.models import usuario_model


def buscar(usuario_id):
    conta = usuario_model.buscar_conta(usuario_id)
    if not conta:
        raise NaoEncontrado("Usuário não encontrado.")
    return conta

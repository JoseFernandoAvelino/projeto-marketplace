from app.exceptions import NaoEncontrado
from app.models import usuario_model


def executar(usuario_id):
    usuario = usuario_model.buscar_por_id(usuario_id)
    if not usuario:
        raise NaoEncontrado("Usuário não encontrado.")
    return usuario

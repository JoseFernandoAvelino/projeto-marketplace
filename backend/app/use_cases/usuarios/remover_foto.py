from app.models import usuario_model
from app.use_cases.usuarios import conta_do_usuario, ver_conta


def executar(usuario_id):
    conta_do_usuario.buscar(usuario_id)

    usuario_model.atualizar_foto(usuario_id, "")
    return ver_conta.executar(usuario_id)

from app.exceptions import DadosInvalidos
from app.models import usuario_model
from app.use_cases.usuarios import conta_do_usuario, ver_conta


def executar(usuario_id):
    conta = conta_do_usuario.buscar(usuario_id)
    if conta["verificado"]:
        raise DadosInvalidos("Sua conta já está verificada.")

    usuario_model.verificar(usuario_id)
    return ver_conta.executar(usuario_id)

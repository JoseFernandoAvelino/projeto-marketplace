from app.exceptions import NaoAutenticado
from app.models import usuario_model
from app.use_cases.usuarios import senhas, ver_conta


def executar(email, senha):
    usuario = usuario_model.buscar_por_email(email)

    if not usuario or not senhas.confere(senha, usuario["senha"]):
        raise NaoAutenticado("E-mail ou senha incorretos.")

    return {campo: usuario[campo] for campo in ver_conta.CAMPOS}

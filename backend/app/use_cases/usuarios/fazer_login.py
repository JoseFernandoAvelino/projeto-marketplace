import bcrypt

from app.exceptions import NaoAutenticado
from app.models import usuario_model


def executar(email, senha):
    usuario = usuario_model.buscar_por_email(email)

    if not usuario or not bcrypt.checkpw(senha.encode(), usuario["senha"].encode()):
        raise NaoAutenticado("E-mail ou senha incorretos.")

    return {"id": usuario["id"], "nome": usuario["nome"], "email": usuario["email"]}

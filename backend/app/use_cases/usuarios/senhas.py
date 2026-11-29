import bcrypt

from app.exceptions import DadosInvalidos

LIMITE_DE_BYTES = 72


def confere(senha, senha_hash):
    if not senha or len(senha.encode()) > LIMITE_DE_BYTES:
        return False
    return bcrypt.checkpw(senha.encode(), senha_hash.encode())


def gerar_hash(senha):
    if len(senha) < 6:
        raise DadosInvalidos("A senha deve ter pelo menos 6 caracteres.")
    if len(senha.encode()) > LIMITE_DE_BYTES:
        raise DadosInvalidos("A senha é longa demais.")
    return bcrypt.hashpw(senha.encode(), bcrypt.gensalt()).decode()

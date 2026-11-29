import bcrypt

from app.exceptions import DadosInvalidos
from app.models import loja_model, usuario_model


def executar(nome, cnpj, telefone, email, senha):
    nome = nome.strip()
    email = email.strip()
    cnpj = "".join(c for c in cnpj if c.isdigit())
    telefone = "".join(c for c in telefone if c.isdigit())

    if not nome or "@" not in email:
        raise DadosInvalidos("Informe o nome da loja e um e-mail válido.")
    if len(cnpj) != 14:
        raise DadosInvalidos("O CNPJ deve ter 14 números.")
    if not telefone or len(telefone) > 11:
        raise DadosInvalidos("Informe um telefone com no máximo 11 números.")
    if len(senha) < 6:
        raise DadosInvalidos("A senha deve ter pelo menos 6 caracteres.")

    if usuario_model.buscar_por_email(email):
        raise DadosInvalidos("E-mail já cadastrado.")
    if loja_model.buscar_por_cnpj(cnpj):
        raise DadosInvalidos("CNPJ já cadastrado.")

    senha_hash = bcrypt.hashpw(senha.encode(), bcrypt.gensalt()).decode()
    return loja_model.criar(nome, email, senha_hash, cnpj, telefone)

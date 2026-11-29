import bcrypt

from app.exceptions import DadosInvalidos
from app.models import usuario_model


def executar(nome, cpf, email, senha):
    cpf = "".join(c for c in cpf if c.isdigit())

    if not nome.strip() or "@" not in email:
        raise DadosInvalidos("Informe o nome e um e-mail válido.")
    if len(cpf) != 11:
        raise DadosInvalidos("O CPF deve ter 11 números.")
    if len(senha) < 6:
        raise DadosInvalidos("A senha deve ter pelo menos 6 caracteres.")

    if usuario_model.buscar_por_email_ou_cpf(email, cpf):
        raise DadosInvalidos("E-mail ou CPF já cadastrado.")

    senha_hash = bcrypt.hashpw(senha.encode(), bcrypt.gensalt()).decode()
    return usuario_model.criar(nome.strip(), cpf, email.strip(), senha_hash)

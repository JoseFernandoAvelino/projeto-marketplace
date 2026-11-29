import bcrypt

from app.exceptions import DadosInvalidos
from app.models import loja_model, usuario_model
from app.use_cases.lojas import cnpj as validador_cnpj


def executar(nome, cnpj, telefone, email, senha):
    nome = nome.strip()
    email = email.strip()
    cnpj = validador_cnpj.limpar(cnpj)
    telefone = "".join(c for c in telefone if c.isdigit())

    if not nome or "@" not in email:
        raise DadosInvalidos("Informe o nome da loja e um e-mail válido.")
    if not validador_cnpj.eh_valido(cnpj):
        raise DadosInvalidos("Informe um CNPJ válido.")
    if len(telefone) not in (10, 11):
        raise DadosInvalidos("Informe o telefone com DDD.")
    if len(senha) < 6:
        raise DadosInvalidos("A senha deve ter pelo menos 6 caracteres.")

    if usuario_model.buscar_por_email(email):
        raise DadosInvalidos("E-mail já cadastrado.")
    if loja_model.buscar_por_cnpj(cnpj):
        raise DadosInvalidos("CNPJ já cadastrado.")

    senha_hash = bcrypt.hashpw(senha.encode(), bcrypt.gensalt()).decode()
    return loja_model.criar(nome, email, senha_hash, cnpj, telefone)

from app.exceptions import DadosInvalidos
from app.models import loja_model, usuario_model
from app.use_cases.usuarios import senhas


def executar(nome, cnpj, telefone, whatsapp, email, senha):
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
    senha_hash = senhas.gerar_hash(senha)

    if usuario_model.buscar_por_email(email):
        raise DadosInvalidos("E-mail já cadastrado.")
    if loja_model.buscar_por_cnpj(cnpj):
        raise DadosInvalidos("CNPJ já cadastrado.")

    return loja_model.criar(nome, email, senha_hash, cnpj, telefone, whatsapp)

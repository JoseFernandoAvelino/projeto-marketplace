from app.exceptions import DadosInvalidos
from app.models import usuario_model
from app.use_cases.usuarios import senhas


def executar(nome, cpf, email, senha):
    cpf = "".join(c for c in cpf if c.isdigit())

    if not nome.strip() or "@" not in email:
        raise DadosInvalidos("Informe o nome e um e-mail válido.")
    if len(cpf) != 11:
        raise DadosInvalidos("O CPF deve ter 11 números.")
    senha_hash = senhas.gerar_hash(senha)

    if usuario_model.buscar_por_email_ou_cpf(email, cpf):
        raise DadosInvalidos("E-mail ou CPF já cadastrado.")

    return usuario_model.criar(nome.strip(), cpf, email.strip(), senha_hash)

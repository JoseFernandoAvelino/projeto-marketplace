from app.exceptions import DadosInvalidos
from app.models import usuario_model
from app.use_cases.usuarios import conta_do_usuario, senhas, ver_conta


def executar(usuario_id, nome, email, cidade, estado, telefone, whatsapp, senha_atual):
    conta = conta_do_usuario.buscar(usuario_id)
    nome = nome.strip()
    email = email.strip()
    telefone = "".join(c for c in telefone if c.isdigit())

    if not nome or "@" not in email:
        raise DadosInvalidos("Informe o nome e um e-mail válido.")
    if conta["tipo"] == "loja" and not 1 <= len(telefone) <= 11:
        raise DadosInvalidos("Informe um telefone com no máximo 11 números.")

    if email != conta["email"]:
        if not senhas.confere(senha_atual, conta["senha"]):
            raise DadosInvalidos("Informe sua senha atual correta para alterar o e-mail.")
        if usuario_model.email_em_uso(email, usuario_id):
            raise DadosInvalidos("E-mail já cadastrado.")

    usuario_model.atualizar_dados(
        usuario_id, nome, email, cidade.strip(), estado.strip().upper(), telefone, whatsapp
    )
    return ver_conta.executar(usuario_id)

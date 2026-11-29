from app.exceptions import NaoEncontrado
from app.models import usuario_model
from app.use_cases.usuarios import senhas


def executar(email, nova_senha):
    usuario = usuario_model.buscar_por_email(email.strip())
    if not usuario:
        raise NaoEncontrado("Não encontramos uma conta com esse e-mail.")

    usuario_model.atualizar_senha(usuario["id"], senhas.gerar_hash(nova_senha))
    return {"sucesso": True}

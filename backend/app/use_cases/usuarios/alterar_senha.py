from app.exceptions import DadosInvalidos
from app.models import usuario_model
from app.use_cases.usuarios import conta_do_usuario, senhas


def executar(usuario_id, senha_atual, nova_senha):
    conta = conta_do_usuario.buscar(usuario_id)
    if not senhas.confere(senha_atual, conta["senha"]):
        raise DadosInvalidos("Senha atual incorreta.")

    usuario_model.atualizar_senha(usuario_id, senhas.gerar_hash(nova_senha))
    return {"sucesso": True}

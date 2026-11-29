from app.exceptions import DadosInvalidos, NaoEncontrado, SemPermissao
from app.models import mensagem_model, proposta_model
from app.use_cases.produtos import situacao
from app.use_cases.propostas.formatacao import em_reais


def executar(proposta_id, usuario_id, status):
    proposta = proposta_model.buscar_com_vendedor(proposta_id)

    if not proposta:
        raise NaoEncontrado("Proposta não encontrada.")
    if proposta["vendedor_id"] != usuario_id:
        raise SemPermissao("Só o vendedor pode responder a proposta.")
    if proposta["status"] != "pendente":
        raise DadosInvalidos("Esta proposta já foi respondida.")
    if status == "aceita" and proposta["vendido"]:
        raise DadosInvalidos(
            f"{situacao.mensagem_de_indisponivel(proposta)} Disponibilize o anúncio antes de aceitar."
        )

    atualizada = proposta_model.atualizar_status(proposta_id, status)
    mensagem_model.criar_resposta(
        proposta["conversa_id"], usuario_id,
        f"Proposta de {em_reais(proposta['valor'])} {status}.",
    )
    return atualizada

from app.exceptions import DadosInvalidos
from app.models import mensagem_model, produto_model, proposta_model
from app.use_cases.conversas import iniciar_conversa
from app.use_cases.propostas.formatacao import em_reais


def executar(usuario_id, produto_id, valor):
    produto = produto_model.buscar_aceita_proposta(produto_id)
    if produto and produto["pausado"]:
        raise DadosInvalidos("Este anúncio está pausado.")
    if produto and not produto["aceita_proposta"]:
        raise DadosInvalidos("Este anúncio não aceita propostas.")

    conversa = iniciar_conversa.executar(produto_id, usuario_id)
    if proposta_model.buscar_pendente(conversa["id"]):
        raise DadosInvalidos("Já existe uma proposta aguardando resposta.")

    proposta = proposta_model.criar(conversa["id"], valor)
    mensagem_model.criar_proposta(
        conversa["id"], usuario_id, f"Proposta de {em_reais(valor)}", proposta["id"]
    )
    return proposta

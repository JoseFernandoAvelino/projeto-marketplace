from app.models import leitura_model, mensagem_model
from app.use_cases.conversas import conversa_do_participante


def executar(conversa_id, usuario_id):
    conversa_do_participante.buscar(conversa_id, usuario_id)

    mensagens = mensagem_model.listar_por_conversa(conversa_id)
    if mensagens:
        leitura_model.marcar(conversa_id, usuario_id, mensagens[-1]["id"])
    return mensagens

from app.models import mensagem_model


def executar(conversa_id):
    return mensagem_model.listar_por_conversa(conversa_id)

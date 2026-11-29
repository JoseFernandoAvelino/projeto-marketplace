from app.models import conversa_model
from app.use_cases.conversas import conversa_do_participante


def executar(conversa_id, usuario_id):
    conversa_do_participante.buscar(conversa_id, usuario_id)
    return conversa_model.buscar_detalhes(conversa_id, usuario_id)

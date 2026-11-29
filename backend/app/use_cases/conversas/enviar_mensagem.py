from app.exceptions import DadosInvalidos
from app.models import mensagem_model
from app.use_cases.conversas import conversa_do_participante


def executar(conversa_id, usuario_id, texto):
    conversa_do_participante.buscar(conversa_id, usuario_id)
    if not texto.strip():
        raise DadosInvalidos("Escreva uma mensagem.")

    return mensagem_model.criar(conversa_id, usuario_id, texto.strip())

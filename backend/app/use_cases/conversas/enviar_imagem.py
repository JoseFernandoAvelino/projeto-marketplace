from app.models import mensagem_model
from app.use_cases.conversas import conversa_do_participante
from app.use_cases.fotos import enviar_foto


def executar(conversa_id, usuario_id, nome_original, conteudo):
    conversa_do_participante.buscar(conversa_id, usuario_id)

    foto = enviar_foto.executar(nome_original, conteudo)
    return mensagem_model.criar_imagem(conversa_id, usuario_id, foto["url"])

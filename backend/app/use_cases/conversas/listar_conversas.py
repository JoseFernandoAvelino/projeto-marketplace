from app.models import conversa_model


def executar(usuario_id):
    return conversa_model.listar_por_usuario(usuario_id)

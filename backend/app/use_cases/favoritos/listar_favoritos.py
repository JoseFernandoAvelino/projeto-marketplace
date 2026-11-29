from app.models import produto_model


def executar(usuario_id):
    return produto_model.listar_favoritos(usuario_id)

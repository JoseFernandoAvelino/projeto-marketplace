from app.models import favorito_model


def executar(produto_id, usuario_id):
    favorito_model.remover(usuario_id, produto_id)
    return {"favoritado": False, "total_favoritos": favorito_model.contar(produto_id)}

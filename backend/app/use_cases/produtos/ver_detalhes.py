from app.exceptions import NaoEncontrado
from app.models import produto_model


def executar(produto_id, usuario_id=None):
    produto = produto_model.buscar_por_id(produto_id, usuario_id)
    if not produto or (produto["pausado"] and produto["vendedor_id"] != usuario_id):
        raise NaoEncontrado("Produto não encontrado.")
    return produto

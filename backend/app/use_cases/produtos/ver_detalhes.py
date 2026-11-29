from app.exceptions import NaoEncontrado
from app.models import produto_model


def executar(produto_id):
    produto = produto_model.buscar_por_id(produto_id)
    if not produto:
        raise NaoEncontrado("Produto não encontrado.")
    return produto

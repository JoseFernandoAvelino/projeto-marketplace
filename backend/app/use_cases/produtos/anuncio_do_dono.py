from app.exceptions import NaoEncontrado, SemPermissao
from app.models import produto_model


def buscar(produto_id, usuario_id):
    produto = produto_model.buscar_simples(produto_id)

    if not produto:
        raise NaoEncontrado("Produto não encontrado.")
    if produto["vendedor_id"] != usuario_id:
        raise SemPermissao("Você só pode alterar os seus próprios anúncios.")

    return produto

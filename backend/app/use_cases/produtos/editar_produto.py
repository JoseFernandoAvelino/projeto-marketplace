from app.exceptions import NaoEncontrado, SemPermissao
from app.models import produto_model


def executar(produto_id, usuario_id, alteracoes):
    produto = produto_model.buscar_simples(produto_id)

    if not produto:
        raise NaoEncontrado("Produto não encontrado.")
    if produto["vendedor_id"] != usuario_id:
        raise SemPermissao("Você só pode editar os seus próprios anúncios.")

    return produto_model.atualizar(produto_id, {**produto, **alteracoes})

from app.exceptions import NaoEncontrado, SemPermissao
from app.models import produto_model
from app.use_cases.produtos import endereco


def executar(produto_id, usuario_id, alteracoes):
    produto = produto_model.buscar_simples(produto_id)

    if not produto:
        raise NaoEncontrado("Produto não encontrado.")
    if produto["vendedor_id"] != usuario_id:
        raise SemPermissao("Você só pode editar os seus próprios anúncios.")

    novo = {**produto, **alteracoes}
    if "cidade" in alteracoes:
        novo = endereco.completar(novo)
    return produto_model.atualizar(produto_id, novo)

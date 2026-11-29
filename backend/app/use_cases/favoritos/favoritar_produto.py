from app.exceptions import DadosInvalidos, NaoEncontrado
from app.models import favorito_model, produto_model, usuario_model


def executar(produto_id, usuario_id):
    if not usuario_model.buscar_por_id(usuario_id):
        raise NaoEncontrado("Usuário não encontrado.")
    produto = produto_model.buscar_situacao(produto_id)
    if not produto or (produto["pausado"] and produto["vendedor_id"] != usuario_id):
        raise NaoEncontrado("Produto não encontrado.")
    if produto["vendedor_id"] == usuario_id:
        raise DadosInvalidos("Você não pode favoritar o seu próprio anúncio.")

    favorito_model.adicionar(usuario_id, produto_id)
    return {"favoritado": True, "total_favoritos": favorito_model.contar(produto_id)}

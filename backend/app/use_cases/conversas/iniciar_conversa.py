from app.exceptions import DadosInvalidos, NaoEncontrado
from app.models import conversa_model, produto_model


def executar(produto_id, comprador_id):
    produto = produto_model.buscar_vendedor(produto_id)
    if not produto:
        raise NaoEncontrado("Produto não encontrado.")
    if produto["vendedor_id"] == comprador_id:
        raise DadosInvalidos("Você não pode conversar sobre o seu próprio anúncio.")

    conversa = conversa_model.buscar_por_produto_e_comprador(produto_id, comprador_id)
    if conversa:
        return conversa
    if produto["pausado"]:
        raise DadosInvalidos("Este anúncio está pausado.")

    return conversa_model.criar(produto_id, comprador_id, produto["vendedor_id"])

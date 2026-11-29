from app.exceptions import DadosInvalidos
from app.models import produto_model
from app.use_cases.produtos import anuncio_do_dono


def executar(produto_id, usuario_id):
    produto = anuncio_do_dono.buscar(produto_id, usuario_id)
    if produto["vendido"]:
        raise DadosInvalidos("Este anúncio já está marcado como vendido ou esgotado.")

    return produto_model.definir_venda(produto_id, True)

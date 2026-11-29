from app.exceptions import DadosInvalidos
from app.models import produto_model
from app.use_cases.produtos import anuncio_do_dono


def executar(produto_id, usuario_id):
    produto = anuncio_do_dono.buscar(produto_id, usuario_id)
    if produto["vendido"]:
        raise DadosInvalidos("Anúncios vendidos ou esgotados não podem ser pausados.")
    if produto["pausado"]:
        raise DadosInvalidos("Este anúncio já está pausado.")

    return produto_model.definir_pausa(produto_id, True)

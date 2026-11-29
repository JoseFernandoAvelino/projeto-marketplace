from app.exceptions import DadosInvalidos
from app.models import produto_model
from app.use_cases.produtos import anuncio_do_dono


def executar(produto_id, usuario_id):
    produto = anuncio_do_dono.buscar(produto_id, usuario_id)
    if not produto["pausado"]:
        raise DadosInvalidos("Este anúncio não está pausado.")

    return produto_model.definir_pausa(produto_id, False)

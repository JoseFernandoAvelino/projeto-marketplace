from app.exceptions import DadosInvalidos
from app.models import destaque_model
from app.use_cases.destaques import plano
from app.use_cases.produtos import anuncio_do_dono


def executar(produto_id, usuario_id):
    produto = anuncio_do_dono.buscar(produto_id, usuario_id)
    if produto["vendido"]:
        raise DadosInvalidos("Disponibilize o anúncio antes de destacá-lo.")
    if produto["pausado"]:
        raise DadosInvalidos("Reative o anúncio antes de destacá-lo.")
    if destaque_model.buscar_por_produto(produto_id):
        raise DadosInvalidos("Este anúncio já está em destaque.")

    return destaque_model.criar(produto_id, plano.VALOR)

from app.models import produto_model

LIMITE = 10


def executar(cidade, usuario_id):
    return produto_model.listar_em_alta(cidade, usuario_id, LIMITE)

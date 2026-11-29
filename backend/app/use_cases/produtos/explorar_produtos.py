from app.models import produto_model


def executar(busca, categoria, vendedor_id):
    return produto_model.listar(busca, categoria, vendedor_id)

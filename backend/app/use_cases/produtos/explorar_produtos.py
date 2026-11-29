from app.models import produto_model


def executar(busca, categoria, vendedor_id, cidade):
    return produto_model.listar(busca, categoria, vendedor_id, cidade)

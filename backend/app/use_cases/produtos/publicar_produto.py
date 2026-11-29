from app.models import produto_model


def executar(dados):
    return produto_model.criar(dados)

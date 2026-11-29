from app.models import loja_model


def executar():
    return loja_model.listar()

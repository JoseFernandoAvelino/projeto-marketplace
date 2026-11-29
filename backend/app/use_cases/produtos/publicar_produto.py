from app.models import produto_model
from app.use_cases.produtos import endereco


def executar(dados):
    return produto_model.criar(endereco.completar(dados))

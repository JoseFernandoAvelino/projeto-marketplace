from app.models import produto_model


def executar(usuario_id, **filtros):
    return produto_model.listar(visitante_id=usuario_id, **filtros)

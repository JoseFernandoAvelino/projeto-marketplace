from app.models import produto_model


def executar(usuario_id):
    return produto_model.listar(
        vendedor_id=usuario_id,
        visitante_id=usuario_id,
        incluir_pausados=True,
        incluir_vendidos=True,
    )

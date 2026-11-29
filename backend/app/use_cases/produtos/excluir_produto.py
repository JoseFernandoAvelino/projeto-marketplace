from app.models import produto_model


def executar(produto_id):
    produto_model.excluir(produto_id)
    return {"sucesso": True, "mensagem": "Produto excluído permanentemente"}

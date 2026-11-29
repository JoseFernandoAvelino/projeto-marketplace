from app.db import executar_um


def buscar_por_produto(produto_id):
    return executar_um("SELECT * FROM destaques WHERE produto_id = %s LIMIT 1", (produto_id,))


def criar(produto_id, valor):
    return executar_um(
        "INSERT INTO destaques (produto_id, valor) VALUES (%s, %s) RETURNING *",
        (produto_id, valor),
    )

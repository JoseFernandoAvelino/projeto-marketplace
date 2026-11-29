from app.db import executar, executar_um


def adicionar(usuario_id, produto_id):
    executar(
        "INSERT INTO favoritos (usuario_id, produto_id) VALUES (%s, %s) ON CONFLICT DO NOTHING",
        (usuario_id, produto_id),
    )


def remover(usuario_id, produto_id):
    executar(
        "DELETE FROM favoritos WHERE usuario_id = %s AND produto_id = %s",
        (usuario_id, produto_id),
    )


def contar(produto_id):
    return executar_um(
        "SELECT COUNT(*) AS total FROM favoritos WHERE produto_id = %s", (produto_id,)
    )["total"]

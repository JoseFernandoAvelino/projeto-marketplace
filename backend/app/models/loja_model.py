from app.db import executar, executar_um


def buscar_por_cnpj(cnpj):
    return executar_um("SELECT usuario_id FROM lojas WHERE cnpj = %s", (cnpj,))


def criar(nome, email, senha_hash, cnpj, telefone):
    return executar_um(
        """WITH novo_usuario AS (
             INSERT INTO usuarios (nome, email, senha) VALUES (%s, %s, %s) RETURNING id, nome, email
           ), nova_loja AS (
             INSERT INTO lojas (usuario_id, cnpj, telefone)
             SELECT id, %s, %s FROM novo_usuario
             RETURNING telefone
           )
           SELECT novo_usuario.*, nova_loja.telefone, 'loja' AS tipo
           FROM novo_usuario, nova_loja""",
        (nome, email, senha_hash, cnpj, telefone),
    )


def listar():
    return executar(
        """SELECT usuarios.id, usuarios.nome, usuarios.criado_em, lojas.telefone,
                  COUNT(produtos.id) AS total_produtos
           FROM lojas
           JOIN usuarios ON usuarios.id = lojas.usuario_id
           LEFT JOIN produtos ON produtos.vendedor_id = usuarios.id
                             AND NOT produtos.pausado AND NOT produtos.vendido
           GROUP BY usuarios.id, lojas.usuario_id
           ORDER BY usuarios.id DESC"""
    )

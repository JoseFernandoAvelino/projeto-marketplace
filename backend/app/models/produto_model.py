from app.db import executar, executar_um

SELECT_PRODUTO = """
    SELECT produtos.*, usuarios.nome AS vendedor_nome,
           lojas.usuario_id IS NOT NULL AS vendedor_eh_loja,
           EXISTS (SELECT 1 FROM destaques WHERE destaques.produto_id = produtos.id) AS destacado,
           (SELECT COUNT(*) FROM favoritos WHERE favoritos.produto_id = produtos.id) AS total_favoritos,
           EXISTS (SELECT 1 FROM favoritos
                    WHERE favoritos.produto_id = produtos.id
                      AND favoritos.usuario_id = %(visitante)s) AS favoritado
    FROM produtos
    JOIN usuarios ON usuarios.id = produtos.vendedor_id
    LEFT JOIN lojas ON lojas.usuario_id = usuarios.id
"""


def listar(
    busca=None,
    categoria=None,
    vendedor_id=None,
    cidade=None,
    visitante_id=None,
    preco_minimo=None,
    preco_maximo=None,
    condicoes=None,
    faz_entrega=False,
    aceita_troca=False,
    incluir_pausados=False,
    incluir_vendidos=False,
):
    filtros = []
    valores = {"visitante": visitante_id}

    if not incluir_pausados:
        filtros.append("NOT produtos.pausado")
    if not incluir_vendidos:
        filtros.append("NOT produtos.vendido")
    if busca:
        filtros.append("produtos.titulo ILIKE %(busca)s")
        valores["busca"] = f"%{busca}%"
    if categoria:
        filtros.append("produtos.categoria = %(categoria)s")
        valores["categoria"] = categoria
    if vendedor_id is not None:
        filtros.append("produtos.vendedor_id = %(vendedor)s")
        valores["vendedor"] = vendedor_id
    if cidade:
        filtros.append("lower(produtos.cidade) = lower(%(cidade)s)")
        valores["cidade"] = cidade.strip()
    if preco_minimo is not None:
        filtros.append("produtos.preco >= %(preco_minimo)s")
        valores["preco_minimo"] = preco_minimo
    if preco_maximo is not None:
        filtros.append("produtos.preco <= %(preco_maximo)s")
        valores["preco_maximo"] = preco_maximo
    if condicoes:
        filtros.append("produtos.condicao = ANY(%(condicoes)s)")
        valores["condicoes"] = list(condicoes)
    if faz_entrega:
        filtros.append("produtos.faz_entrega")
    if aceita_troca:
        filtros.append("produtos.aceita_troca")

    where = "WHERE " + " AND ".join(filtros) if filtros else ""
    return executar(f"{SELECT_PRODUTO} {where} ORDER BY produtos.criado_em DESC", valores)


def listar_em_alta(cidade, visitante_id, limite):
    filtro_de_cidade = "AND lower(produtos.cidade) = lower(%(cidade)s)" if cidade else ""
    return executar(
        f"""{SELECT_PRODUTO}
            WHERE NOT produtos.pausado AND NOT produtos.vendido
              AND EXISTS (SELECT 1 FROM favoritos WHERE favoritos.produto_id = produtos.id)
              {filtro_de_cidade}
            ORDER BY total_favoritos DESC, produtos.criado_em DESC
            LIMIT %(limite)s""",
        {"visitante": visitante_id, "cidade": (cidade or "").strip(), "limite": limite},
    )


def listar_favoritos(usuario_id):
    return executar(
        f"""{SELECT_PRODUTO}
            JOIN favoritos AS meus
              ON meus.produto_id = produtos.id AND meus.usuario_id = %(visitante)s
            WHERE NOT produtos.pausado OR produtos.vendedor_id = %(visitante)s
            ORDER BY meus.criado_em DESC, produtos.id DESC""",
        {"visitante": usuario_id},
    )


def listar_cidades():
    return executar(
        """SELECT MIN(cidade) AS cidade, MAX(estado) AS estado, COUNT(*) AS total
           FROM produtos
           WHERE NOT pausado AND NOT vendido AND cidade <> ''
           GROUP BY lower(cidade)
           ORDER BY total DESC, cidade"""
    )


def buscar_por_id(produto_id, visitante_id=None):
    return executar_um(
        f"{SELECT_PRODUTO} WHERE produtos.id = %(produto)s",
        {"visitante": visitante_id, "produto": produto_id},
    )


def buscar_simples(produto_id):
    return executar_um("SELECT * FROM produtos WHERE id = %s", (produto_id,))


def buscar_situacao(produto_id):
    return executar_um(
        """SELECT vendedor_id, aceita_proposta, pausado, vendido, tem_estoque
           FROM produtos WHERE id = %s""",
        (produto_id,),
    )


def definir_pausa(produto_id, pausado):
    return executar_um(
        "UPDATE produtos SET pausado = %s WHERE id = %s RETURNING *",
        (pausado, produto_id),
    )


def definir_venda(produto_id, vendido):
    return executar_um(
        "UPDATE produtos SET vendido = %s, pausado = FALSE WHERE id = %s RETURNING *",
        (vendido, produto_id),
    )


def criar(dados):
    return executar_um(
        """INSERT INTO produtos
             (vendedor_id, titulo, descricao, categoria, preco, condicao,
              aceita_proposta, faz_entrega, aceita_troca, localizacao, cidade, estado, imagens,
              tem_estoque)
           VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
           RETURNING *""",
        (
            dados["usuario_id"], dados["titulo"], dados["descricao"], dados["categoria"], dados["preco"],
            dados["condicao"], dados["aceita_proposta"], dados["faz_entrega"], dados["aceita_troca"],
            dados["localizacao"], dados["cidade"], dados["estado"], dados["imagens"], dados["tem_estoque"],
        ),
    )


def atualizar(produto_id, dados):
    return executar_um(
        """UPDATE produtos SET
             titulo = %s, descricao = %s, categoria = %s, preco = %s, condicao = %s,
             aceita_proposta = %s, faz_entrega = %s, aceita_troca = %s, localizacao = %s,
             cidade = %s, estado = %s, imagens = %s, tem_estoque = %s
           WHERE id = %s
           RETURNING *""",
        (
            dados["titulo"], dados["descricao"], dados["categoria"], dados["preco"], dados["condicao"],
            dados["aceita_proposta"], dados["faz_entrega"], dados["aceita_troca"], dados["localizacao"],
            dados["cidade"], dados["estado"], dados["imagens"], bool(dados["tem_estoque"]), produto_id,
        ),
    )


def excluir(produto_id):
    executar("DELETE FROM mensagens WHERE conversa_id IN (SELECT id FROM conversas WHERE produto_id = %s)", (produto_id,))
    executar("DELETE FROM propostas WHERE conversa_id IN (SELECT id FROM conversas WHERE produto_id = %s)", (produto_id,))
    executar("DELETE FROM conversas WHERE produto_id = %s", (produto_id,))
    executar("DELETE FROM produtos WHERE id = %s", (produto_id,))

from app.db import executar, executar_um

SELECT_CONVERSA = """
    SELECT conversas.*,
           produtos.titulo AS produto_titulo,
           produtos.preco AS produto_preco,
           produtos.imagens[1] AS produto_imagem,
           produtos.pausado AS produto_pausado,
           produtos.vendido AS produto_vendido,
           produtos.tem_estoque AS produto_tem_estoque,
           produtos.aceita_proposta AS produto_aceita_proposta,
           comprador.nome AS comprador_nome,
           vendedor.nome AS vendedor_nome,
           outro.id AS outro_id,
           outro.nome AS outro_nome,
           outro.foto_url AS outro_foto,
           outro.verificado AS outro_verificado,
           loja.usuario_id IS NOT NULL AS outro_eh_loja,
           loja.telefone AS outro_telefone,
           COALESCE(loja.whatsapp, FALSE) AS outro_whatsapp,
           ultima.texto AS ultima_mensagem,
           ultima.tipo AS ultima_mensagem_tipo,
           ultima.criado_em AS ultima_mensagem_em,
           ultima.remetente_id AS ultima_mensagem_remetente_id,
           (SELECT COUNT(*) FROM mensagens
             WHERE mensagens.conversa_id = conversas.id
               AND mensagens.remetente_id <> %(usuario)s
               AND mensagens.id > COALESCE(
                     (SELECT ultima_mensagem_id FROM leituras
                       WHERE leituras.conversa_id = conversas.id
                         AND leituras.usuario_id = %(usuario)s), 0)
           ) AS nao_lidas
    FROM conversas
    JOIN produtos ON produtos.id = conversas.produto_id
    JOIN usuarios comprador ON comprador.id = conversas.comprador_id
    JOIN usuarios vendedor ON vendedor.id = conversas.vendedor_id
    JOIN usuarios outro ON outro.id =
         CASE WHEN conversas.comprador_id = %(usuario)s
              THEN conversas.vendedor_id ELSE conversas.comprador_id END
    LEFT JOIN lojas loja ON loja.usuario_id = outro.id
    LEFT JOIN LATERAL (
      SELECT texto, tipo, criado_em, remetente_id FROM mensagens
      WHERE mensagens.conversa_id = conversas.id
      ORDER BY id DESC LIMIT 1
    ) AS ultima ON TRUE
"""


def buscar_por_id(conversa_id):
    return executar_um("SELECT * FROM conversas WHERE id = %s", (conversa_id,))


def buscar_por_produto_e_comprador(produto_id, comprador_id):
    return executar_um(
        "SELECT * FROM conversas WHERE produto_id = %s AND comprador_id = %s",
        (produto_id, comprador_id),
    )


def criar(produto_id, comprador_id, vendedor_id):
    return executar_um(
        "INSERT INTO conversas (produto_id, comprador_id, vendedor_id) VALUES (%s, %s, %s) RETURNING *",
        (produto_id, comprador_id, vendedor_id),
    )


def listar_por_usuario(usuario_id):
    return executar(
        f"""{SELECT_CONVERSA}
            WHERE (conversas.comprador_id = %(usuario)s OR conversas.vendedor_id = %(usuario)s)
              AND ultima.criado_em IS NOT NULL
            ORDER BY ultima.criado_em DESC, conversas.id DESC""",
        {"usuario": usuario_id},
    )


def buscar_detalhes(conversa_id, usuario_id):
    return executar_um(
        f"{SELECT_CONVERSA} WHERE conversas.id = %(conversa)s",
        {"conversa": conversa_id, "usuario": usuario_id},
    )

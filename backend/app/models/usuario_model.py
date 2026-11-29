from app.db import executar, executar_um

TIPO_DA_CONTA = "CASE WHEN lojas.usuario_id IS NULL THEN 'cliente' ELSE 'loja' END AS tipo"
COM_LOJA = "usuarios LEFT JOIN lojas ON lojas.usuario_id = usuarios.id"
CONTATO_DA_LOJA = "lojas.telefone, COALESCE(lojas.whatsapp, FALSE) AS whatsapp"


def buscar_por_email_ou_cpf(email, cpf):
    return executar_um("SELECT id FROM usuarios WHERE email = %s OR cpf = %s", (email, cpf))


def buscar_por_email(email):
    return executar_um(
        f"SELECT usuarios.*, {CONTATO_DA_LOJA}, {TIPO_DA_CONTA} FROM {COM_LOJA} WHERE usuarios.email = %s",
        (email,),
    )


def buscar_conta(usuario_id):
    return executar_um(
        f"""SELECT usuarios.*, {CONTATO_DA_LOJA}, lojas.cnpj, {TIPO_DA_CONTA}
            FROM {COM_LOJA} WHERE usuarios.id = %s""",
        (usuario_id,),
    )


def buscar_por_id(usuario_id):
    return executar_um(
        f"""SELECT usuarios.id, usuarios.nome, usuarios.criado_em, usuarios.foto_url,
                   usuarios.verificado, {CONTATO_DA_LOJA}, {TIPO_DA_CONTA}
            FROM {COM_LOJA}
            WHERE usuarios.id = %s""",
        (usuario_id,),
    )


def email_em_uso(email, usuario_id):
    return executar_um("SELECT id FROM usuarios WHERE email = %s AND id <> %s", (email, usuario_id))


def criar(nome, cpf, email, senha_hash):
    return executar_um(
        "INSERT INTO usuarios (nome, cpf, email, senha) VALUES (%s, %s, %s, %s) RETURNING id, nome, email",
        (nome, cpf, email, senha_hash),
    )


def atualizar_dados(usuario_id, nome, email, cidade, estado, telefone, whatsapp):
    executar(
        """WITH conta AS (
             UPDATE usuarios SET nome = %s, email = %s, cidade = %s, estado = %s
             WHERE id = %s RETURNING id
           )
           UPDATE lojas SET telefone = %s, whatsapp = %s
           WHERE usuario_id = (SELECT id FROM conta)""",
        (nome, email, cidade, estado, usuario_id, telefone, whatsapp),
    )


def atualizar_senha(usuario_id, senha_hash):
    executar("UPDATE usuarios SET senha = %s WHERE id = %s", (senha_hash, usuario_id))


def atualizar_foto(usuario_id, foto_url):
    executar("UPDATE usuarios SET foto_url = %s WHERE id = %s", (foto_url, usuario_id))


def verificar(usuario_id):
    executar("UPDATE usuarios SET verificado = TRUE WHERE id = %s", (usuario_id,))

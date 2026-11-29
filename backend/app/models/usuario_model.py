from app.db import executar_um

# O tipo da conta vem da existência de um registro na tabela lojas.
TIPO_DA_CONTA = "CASE WHEN lojas.usuario_id IS NULL THEN 'cliente' ELSE 'loja' END AS tipo"
COM_LOJA = "usuarios LEFT JOIN lojas ON lojas.usuario_id = usuarios.id"


def buscar_por_email_ou_cpf(email, cpf):
    return executar_um("SELECT id FROM usuarios WHERE email = %s OR cpf = %s", (email, cpf))


def buscar_por_email(email):
    return executar_um(
        f"SELECT usuarios.*, lojas.telefone, {TIPO_DA_CONTA} FROM {COM_LOJA} WHERE usuarios.email = %s",
        (email,),
    )


def buscar_por_id(usuario_id):
    return executar_um(
        f"""SELECT usuarios.id, usuarios.nome, usuarios.email, usuarios.criado_em,
                   lojas.telefone, {TIPO_DA_CONTA}
            FROM {COM_LOJA}
            WHERE usuarios.id = %s""",
        (usuario_id,),
    )


def criar(nome, cpf, email, senha_hash):
    return executar_um(
        "INSERT INTO usuarios (nome, cpf, email, senha) VALUES (%s, %s, %s, %s) RETURNING id, nome, email",
        (nome, cpf, email, senha_hash),
    )

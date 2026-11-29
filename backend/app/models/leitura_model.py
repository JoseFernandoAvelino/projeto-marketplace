from app.db import executar


def marcar(conversa_id, usuario_id, ultima_mensagem_id):
    executar(
        """INSERT INTO leituras (conversa_id, usuario_id, ultima_mensagem_id)
           VALUES (%s, %s, %s)
           ON CONFLICT (conversa_id, usuario_id)
           DO UPDATE SET ultima_mensagem_id = EXCLUDED.ultima_mensagem_id
           WHERE leituras.ultima_mensagem_id < EXCLUDED.ultima_mensagem_id""",
        (conversa_id, usuario_id, ultima_mensagem_id),
    )

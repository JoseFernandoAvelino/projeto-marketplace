import logging
import os
import urllib.error
import urllib.request

from app.exceptions import FalhaNoArmazenamento

PASTA_LOCAL = "uploads"
BUCKET = "fotos"


def salvar(nome_arquivo, conteudo, tipo):
    url = os.getenv("SUPABASE_URL", "").strip().rstrip("/")
    chave = os.getenv("SUPABASE_SECRET_KEY", "").strip()

    if url and chave:
        return salvar_no_supabase(url, chave, nome_arquivo, conteudo, tipo)
    return salvar_no_disco(nome_arquivo, conteudo)


def salvar_no_supabase(url, chave, nome_arquivo, conteudo, tipo):
    pedido = urllib.request.Request(
        f"{url}/storage/v1/object/{BUCKET}/{nome_arquivo}",
        data=conteudo,
        method="POST",
        headers={"apikey": chave, "Content-Type": tipo},
    )
    try:
        with urllib.request.urlopen(pedido, timeout=30):
            pass
    except urllib.error.HTTPError as erro:
        logging.error("Supabase Storage respondeu %s: %s", erro.code, erro.read()[:300])
        raise FalhaNoArmazenamento("Não foi possível salvar a imagem.") from erro
    except OSError as erro:
        logging.error("Sem conexão com o Supabase Storage: %s", erro)
        raise FalhaNoArmazenamento("Não foi possível salvar a imagem.") from erro

    return f"{url}/storage/v1/object/public/{BUCKET}/{nome_arquivo}"


def salvar_no_disco(nome_arquivo, conteudo):
    os.makedirs(PASTA_LOCAL, exist_ok=True)
    with open(os.path.join(PASTA_LOCAL, nome_arquivo), "wb") as destino:
        destino.write(conteudo)

    return f"/{PASTA_LOCAL}/{nome_arquivo}"

import os
import shutil
from uuid import uuid4

PASTA_UPLOADS = "uploads"


def executar(nome_original, conteudo):
    os.makedirs(PASTA_UPLOADS, exist_ok=True)

    extensao = nome_original.split(".")[-1] if nome_original and "." in nome_original else "jpg"
    nome_arquivo = f"{uuid4().hex}.{extensao}"
    caminho_salvo = f"{PASTA_UPLOADS}/{nome_arquivo}"

    with open(caminho_salvo, "wb") as destino:
        shutil.copyfileobj(conteudo, destino)

    return {"url": f"/{caminho_salvo}"}

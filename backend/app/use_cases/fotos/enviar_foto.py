import os
from uuid import uuid4

from app import storage
from app.exceptions import DadosInvalidos

TIPOS_ACEITOS = {
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".webp": "image/webp",
    ".gif": "image/gif",
    ".heic": "image/heic",
}


def executar(nome_original, conteudo):
    extensao = os.path.splitext(nome_original or "")[1].lower()
    if extensao not in TIPOS_ACEITOS:
        raise DadosInvalidos("Envie apenas imagens.")

    nome_arquivo = f"{uuid4().hex}{extensao}"
    url = storage.salvar(nome_arquivo, conteudo.read(), TIPOS_ACEITOS[extensao])
    return {"url": url}

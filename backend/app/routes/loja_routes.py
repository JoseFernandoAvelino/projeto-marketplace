from fastapi import APIRouter

from app.schemas.loja_schema import NovaLoja
from app.use_cases import lojas

router = APIRouter(tags=["Lojas"])


@router.post("/lojas", status_code=201)
def cadastrar_loja(dados: NovaLoja):
    return lojas.cadastrar_loja.executar(
        dados.nome, dados.cnpj, dados.telefone, dados.whatsapp, dados.email, dados.senha
    )


@router.get("/lojas")
def listar_lojas():
    return lojas.listar_lojas.executar()

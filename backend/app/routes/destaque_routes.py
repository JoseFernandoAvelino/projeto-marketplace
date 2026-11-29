from fastapi import APIRouter

from app.schemas.produto_schema import AcaoDoUsuario
from app.use_cases import destaques

router = APIRouter(tags=["Destaques"])


@router.get("/destaques/plano")
def ver_plano():
    return destaques.ver_plano.executar()


@router.post("/produtos/{produto_id}/destaque", status_code=201)
def destacar_produto(produto_id: int, dados: AcaoDoUsuario):
    return destaques.destacar_produto.executar(produto_id, dados.usuario_id)

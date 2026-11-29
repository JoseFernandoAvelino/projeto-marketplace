from fastapi import APIRouter

from app.schemas.produto_schema import AcaoDoUsuario
from app.use_cases import favoritos

router = APIRouter(tags=["Favoritos"])


@router.get("/usuarios/{usuario_id}/favoritos")
def listar_favoritos(usuario_id: int):
    return favoritos.listar_favoritos.executar(usuario_id)


@router.post("/produtos/{produto_id}/favorito")
def favoritar_produto(produto_id: int, dados: AcaoDoUsuario):
    return favoritos.favoritar_produto.executar(produto_id, dados.usuario_id)


@router.delete("/produtos/{produto_id}/favorito")
def desfavoritar_produto(produto_id: int, usuario_id: int):
    return favoritos.desfavoritar_produto.executar(produto_id, usuario_id)

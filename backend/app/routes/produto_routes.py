from fastapi import APIRouter

from app.schemas.produto_schema import EdicaoProduto, NovoProduto
from app.use_cases import produtos

router = APIRouter(tags=["Produtos"])


@router.get("/produtos")
def listar_produtos(busca: str | None = None, categoria: str | None = None, vendedor_id: int | None = None):
    return produtos.explorar_produtos.executar(busca, categoria, vendedor_id)


@router.get("/produtos/{produto_id}")
def buscar_produto(produto_id: int):
    return produtos.ver_detalhes.executar(produto_id)


@router.post("/produtos", status_code=201)
def publicar_produto(dados: NovoProduto):
    return produtos.publicar_produto.executar(dados.model_dump())


@router.put("/produtos/{produto_id}")
def editar_produto(produto_id: int, dados: EdicaoProduto):
    return produtos.editar_produto.executar(
        produto_id, dados.usuario_id, dados.model_dump(exclude_unset=True)
    )


@router.delete("/produtos/{id}")
def excluir_produto(id: int):
    return produtos.excluir_produto.executar(id)

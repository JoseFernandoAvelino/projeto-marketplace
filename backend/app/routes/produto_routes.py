from fastapi import APIRouter

from app.schemas.produto_schema import AcaoDoDono, EdicaoProduto, NovoProduto
from app.use_cases import produtos

router = APIRouter(tags=["Produtos"])


@router.get("/produtos")
def listar_produtos(
    busca: str | None = None,
    categoria: str | None = None,
    vendedor_id: int | None = None,
    cidade: str | None = None,
):
    return produtos.explorar_produtos.executar(busca, categoria, vendedor_id, cidade)


@router.get("/cidades")
def listar_cidades():
    return produtos.listar_cidades.executar()


@router.get("/produtos/{produto_id}")
def buscar_produto(produto_id: int, usuario_id: int | None = None):
    return produtos.ver_detalhes.executar(produto_id, usuario_id)


@router.get("/usuarios/{usuario_id}/anuncios")
def listar_meus_anuncios(usuario_id: int):
    return produtos.listar_meus_anuncios.executar(usuario_id)


@router.post("/produtos/{produto_id}/pausar")
def pausar_produto(produto_id: int, dados: AcaoDoDono):
    return produtos.pausar_produto.executar(produto_id, dados.usuario_id)


@router.post("/produtos/{produto_id}/reativar")
def reativar_produto(produto_id: int, dados: AcaoDoDono):
    return produtos.reativar_produto.executar(produto_id, dados.usuario_id)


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

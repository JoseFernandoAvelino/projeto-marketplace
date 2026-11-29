from fastapi import APIRouter, Query

from app.schemas.produto_schema import AcaoDoUsuario, Condicao, EdicaoProduto, NovoProduto
from app.use_cases import produtos

router = APIRouter(tags=["Produtos"])


@router.get("/produtos")
def listar_produtos(
    busca: str | None = None,
    categoria: str | None = None,
    vendedor_id: int | None = None,
    cidade: str | None = None,
    usuario_id: int | None = None,
    preco_minimo: float | None = Query(None, ge=0),
    preco_maximo: float | None = Query(None, ge=0),
    condicao: list[Condicao] | None = Query(None),
    faz_entrega: bool = False,
    aceita_troca: bool = False,
    incluir_vendidos: bool = False,
):
    return produtos.explorar_produtos.executar(
        usuario_id,
        busca=busca,
        categoria=categoria,
        vendedor_id=vendedor_id,
        cidade=cidade,
        preco_minimo=preco_minimo,
        preco_maximo=preco_maximo,
        condicoes=condicao,
        faz_entrega=faz_entrega,
        aceita_troca=aceita_troca,
        incluir_vendidos=incluir_vendidos,
    )


@router.get("/cidades")
def listar_cidades():
    return produtos.listar_cidades.executar()


@router.get("/produtos/em-alta")
def listar_em_alta(cidade: str | None = None, usuario_id: int | None = None):
    return produtos.listar_em_alta.executar(cidade, usuario_id)


@router.get("/produtos/{produto_id}")
def buscar_produto(produto_id: int, usuario_id: int | None = None):
    return produtos.ver_detalhes.executar(produto_id, usuario_id)


@router.get("/usuarios/{usuario_id}/anuncios")
def listar_meus_anuncios(usuario_id: int):
    return produtos.listar_meus_anuncios.executar(usuario_id)


@router.post("/produtos/{produto_id}/pausar")
def pausar_produto(produto_id: int, dados: AcaoDoUsuario):
    return produtos.pausar_produto.executar(produto_id, dados.usuario_id)


@router.post("/produtos/{produto_id}/reativar")
def reativar_produto(produto_id: int, dados: AcaoDoUsuario):
    return produtos.reativar_produto.executar(produto_id, dados.usuario_id)


@router.post("/produtos/{produto_id}/vender")
def marcar_vendido(produto_id: int, dados: AcaoDoUsuario):
    return produtos.marcar_vendido.executar(produto_id, dados.usuario_id)


@router.post("/produtos/{produto_id}/disponibilizar")
def disponibilizar_produto(produto_id: int, dados: AcaoDoUsuario):
    return produtos.disponibilizar_produto.executar(produto_id, dados.usuario_id)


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

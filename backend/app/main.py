import os

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles

from app.exceptions import (
    DadosInvalidos,
    ErroDeNegocio,
    FalhaNoArmazenamento,
    NaoAutenticado,
    NaoEncontrado,
    SemPermissao,
)
from app.routes import (
    conversa_routes,
    destaque_routes,
    favorito_routes,
    foto_routes,
    loja_routes,
    produto_routes,
    proposta_routes,
    usuario_routes,
)

STATUS_DOS_ERROS = {
    DadosInvalidos: 400,
    NaoAutenticado: 401,
    SemPermissao: 403,
    NaoEncontrado: 404,
    FalhaNoArmazenamento: 502,
}

app = FastAPI(
    title="API do Marketplace",
    description="Backend do App Marketplace: usuários, produtos, chat e propostas.",
)

os.makedirs("uploads", exist_ok=True)
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.exception_handler(ErroDeNegocio)
def tratar_erro_de_negocio(request: Request, erro: ErroDeNegocio):
    return JSONResponse(status_code=STATUS_DOS_ERROS[type(erro)], content={"detail": str(erro)})


@app.get("/", tags=["Início"])
def inicio():
    return {"api": "Marketplace", "status": "ok", "documentacao": "/docs"}


app.include_router(usuario_routes.router)
app.include_router(loja_routes.router)
app.include_router(produto_routes.router)
app.include_router(destaque_routes.router)
app.include_router(favorito_routes.router)
app.include_router(foto_routes.router)
app.include_router(conversa_routes.router)
app.include_router(proposta_routes.router)
from fastapi import APIRouter, File, UploadFile

from app.schemas.usuario_schema import (
    AtualizacaoDeConta,
    Login,
    NovoUsuario,
    RedefinicaoDeSenha,
    TrocaDeSenha,
)
from app.use_cases import usuarios

router = APIRouter(tags=["Usuários"])


@router.post("/usuarios", status_code=201)
def cadastrar(dados: NovoUsuario):
    return usuarios.fazer_cadastro.executar(dados.nome, dados.cpf, dados.email, dados.senha)


@router.post("/login")
def login(dados: Login):
    return usuarios.fazer_login.executar(dados.email, dados.senha)


@router.post("/redefinir-senha")
def redefinir_senha(dados: RedefinicaoDeSenha):
    return usuarios.redefinir_senha.executar(dados.email, dados.nova_senha)


@router.get("/usuarios/{usuario_id}")
def buscar_usuario(usuario_id: int):
    return usuarios.ver_usuario.executar(usuario_id)


@router.get("/usuarios/{usuario_id}/conta")
def ver_conta(usuario_id: int):
    return usuarios.ver_conta.executar(usuario_id)


@router.put("/usuarios/{usuario_id}")
def atualizar_dados(usuario_id: int, dados: AtualizacaoDeConta):
    return usuarios.atualizar_dados.executar(
        usuario_id,
        dados.nome,
        dados.email,
        dados.cidade,
        dados.estado,
        dados.telefone,
        dados.whatsapp,
        dados.senha_atual,
    )


@router.put("/usuarios/{usuario_id}/senha")
def alterar_senha(usuario_id: int, dados: TrocaDeSenha):
    return usuarios.alterar_senha.executar(usuario_id, dados.senha_atual, dados.nova_senha)


@router.post("/usuarios/{usuario_id}/foto")
def alterar_foto(usuario_id: int, file: UploadFile = File(...)):
    return usuarios.alterar_foto.executar(usuario_id, file.filename, file.file)


@router.delete("/usuarios/{usuario_id}/foto")
def remover_foto(usuario_id: int):
    return usuarios.remover_foto.executar(usuario_id)


@router.post("/usuarios/{usuario_id}/verificacao")
def verificar_conta(usuario_id: int):
    return usuarios.verificar_conta.executar(usuario_id)

from fastapi import APIRouter

from app.schemas.usuario_schema import Login, NovoUsuario
from app.use_cases import usuarios

router = APIRouter(tags=["Usuários"])


@router.post("/usuarios", status_code=201)
def cadastrar(dados: NovoUsuario):
    return usuarios.fazer_cadastro.executar(dados.nome, dados.cpf, dados.email, dados.senha)


@router.post("/login")
def login(dados: Login):
    return usuarios.fazer_login.executar(dados.email, dados.senha)


@router.get("/usuarios/{usuario_id}")
def buscar_usuario(usuario_id: int):
    return usuarios.ver_usuario.executar(usuario_id)

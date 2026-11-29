from pydantic import BaseModel, Field


class NovoUsuario(BaseModel):
    nome: str
    cpf: str
    email: str
    senha: str


class Login(BaseModel):
    email: str
    senha: str


class AtualizacaoDeConta(BaseModel):
    nome: str = Field(max_length=100)
    email: str = Field(max_length=150)
    cidade: str = Field("", max_length=55)
    estado: str = Field("", max_length=2)
    telefone: str = ""
    whatsapp: bool = False
    senha_atual: str = ""


class RedefinicaoDeSenha(BaseModel):
    email: str
    nova_senha: str


class TrocaDeSenha(BaseModel):
    senha_atual: str
    nova_senha: str

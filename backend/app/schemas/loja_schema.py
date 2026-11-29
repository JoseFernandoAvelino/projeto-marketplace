from pydantic import BaseModel, Field


class NovaLoja(BaseModel):
    nome: str = Field(max_length=100)
    cnpj: str
    telefone: str
    whatsapp: bool = False
    email: str = Field(max_length=150)
    senha: str

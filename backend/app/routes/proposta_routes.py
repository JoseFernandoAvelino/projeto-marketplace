from fastapi import APIRouter

from app.schemas.proposta_schema import NovaProposta, RespostaProposta
from app.use_cases import propostas

router = APIRouter(tags=["Propostas"])


@router.post("/propostas", status_code=201)
def fazer_proposta(dados: NovaProposta):
    return propostas.enviar_proposta.executar(dados.usuario_id, dados.produto_id, dados.valor)


@router.put("/propostas/{proposta_id}")
def responder_proposta(proposta_id: int, dados: RespostaProposta):
    return propostas.responder_proposta.executar(proposta_id, dados.usuario_id, dados.status)

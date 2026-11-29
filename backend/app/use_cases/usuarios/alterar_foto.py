from app.models import usuario_model
from app.use_cases.fotos import enviar_foto
from app.use_cases.usuarios import conta_do_usuario, ver_conta


def executar(usuario_id, nome_original, conteudo):
    conta_do_usuario.buscar(usuario_id)

    foto = enviar_foto.executar(nome_original, conteudo)
    usuario_model.atualizar_foto(usuario_id, foto["url"])
    return ver_conta.executar(usuario_id)

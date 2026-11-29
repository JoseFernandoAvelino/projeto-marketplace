from app.exceptions import DadosInvalidos


def mensagem_de_indisponivel(produto):
    if produto["vendido"]:
        return "Este produto está esgotado." if produto["tem_estoque"] else "Este produto já foi vendido."
    return None


def exigir_a_venda(produto):
    if produto["pausado"]:
        raise DadosInvalidos("Este anúncio está pausado.")
    if produto["vendido"]:
        raise DadosInvalidos(mensagem_de_indisponivel(produto))

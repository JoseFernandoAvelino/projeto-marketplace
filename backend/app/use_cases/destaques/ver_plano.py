from app.use_cases.destaques import plano


def executar():
    return {"valor": plano.VALOR, "duracao": plano.DURACAO}

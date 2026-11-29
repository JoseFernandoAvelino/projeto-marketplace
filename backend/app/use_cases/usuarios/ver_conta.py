from app.use_cases.usuarios import conta_do_usuario

CAMPOS = (
    "id", "nome", "email", "tipo", "telefone", "whatsapp", "cidade", "estado", "foto_url", "verificado"
)


def ocultar_documento(cpf, cnpj):
    if cnpj:
        return f"**.{cnpj[2:5]}.{cnpj[5:8]}/{cnpj[8:12]}-**"
    if cpf:
        return f"***.{cpf[3:6]}.{cpf[6:9]}-**"
    return ""


def executar(usuario_id):
    conta = conta_do_usuario.buscar(usuario_id)
    dados = {campo: conta[campo] for campo in CAMPOS}
    dados["documento"] = ocultar_documento(conta["cpf"], conta["cnpj"])
    return dados

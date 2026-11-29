"""Validação de CNPJ, no formato numérico e no alfanumérico (vigente desde julho de 2026)."""

import re

PESOS = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]


def limpar(cnpj):
    return re.sub(r"[.\-/\s]", "", cnpj).upper()


def digito_verificador(base):
    # Cada caractere vale o seu código ASCII menos 48 ("0" = 0, "A" = 17).
    soma = sum((ord(c) - 48) * peso for c, peso in zip(base, PESOS[-len(base):]))
    resto = soma % 11
    return "0" if resto < 2 else str(11 - resto)


def eh_valido(cnpj):
    if not re.fullmatch(r"[0-9A-Z]{12}[0-9]{2}", cnpj) or len(set(cnpj)) == 1:
        return False
    primeiro = digito_verificador(cnpj[:12])
    segundo = digito_verificador(cnpj[:12] + primeiro)
    return cnpj[12:] == primeiro + segundo

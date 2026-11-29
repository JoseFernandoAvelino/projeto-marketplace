class ErroDeNegocio(Exception):
    pass


class DadosInvalidos(ErroDeNegocio):
    pass


class NaoAutenticado(ErroDeNegocio):
    pass


class SemPermissao(ErroDeNegocio):
    pass


class NaoEncontrado(ErroDeNegocio):
    pass


class FalhaNoArmazenamento(ErroDeNegocio):
    pass

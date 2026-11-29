function aplicarMascara(caracteres: string, mascara: string) {
  let resultado = "";
  let indice = 0;
  for (const simbolo of mascara) {
    if (indice >= caracteres.length) break;
    resultado += simbolo === "#" ? caracteres[indice++] : simbolo;
  }
  return resultado;
}

export function mascaraCpf(texto: string) {
  return aplicarMascara(texto.replace(/\D/g, ""), "###.###.###-##");
}

export function mascaraCnpj(texto: string) {
  return aplicarMascara(texto.replace(/\D/g, ""), "##.###.###/####-##");
}

export function mascaraTelefone(texto: string) {
  return aplicarMascara(texto.replace(/\D/g, ""), "#######-####");
}

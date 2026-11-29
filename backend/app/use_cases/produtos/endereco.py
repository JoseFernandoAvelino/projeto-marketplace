def completar(dados):
    dados["cidade"] = (dados.get("cidade") or "").strip()
    dados["estado"] = (dados.get("estado") or "").strip().upper()

    if dados["cidade"]:
        dados["localizacao"] = " - ".join(
            parte for parte in (dados["cidade"], dados["estado"]) if parte
        )

    return dados

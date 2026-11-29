import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { lerPreco } from "../lib/produtos";
import { Botao } from "./Botao";
import { FolhaInferior } from "./FolhaInferior";

interface ModalPrecoProps {
  minimo: number | null;
  maximo: number | null;
  onAplicar: (minimo: number | null, maximo: number | null) => void;
  onFechar: () => void;
}

function paraTexto(valor: number | null) {
  return valor === null ? "" : String(valor).replace(".", ",");
}

function paraValor(texto: string) {
  return texto.trim() ? lerPreco(texto) : null;
}

export function ModalPreco({
  minimo,
  maximo,
  onAplicar,
  onFechar,
}: ModalPrecoProps) {
  const [textoMinimo, setTextoMinimo] = useState(paraTexto(minimo));
  const [textoMaximo, setTextoMaximo] = useState(paraTexto(maximo));
  const [erro, setErro] = useState("");

  function aplicar() {
    const novoMinimo = paraValor(textoMinimo);
    const novoMaximo = paraValor(textoMaximo);
    const invalido = [novoMinimo, novoMaximo].some(
      (valor) => valor !== null && (Number.isNaN(valor) || valor < 0),
    );
    if (invalido) return setErro("Informe valores válidos.");
    if (novoMinimo !== null && novoMaximo !== null && novoMinimo > novoMaximo) {
      return setErro("O mínimo não pode ser maior que o máximo.");
    }
    onAplicar(novoMinimo, novoMaximo);
  }

  const campos = [
    { rotulo: "Mínimo", valor: textoMinimo, mudar: setTextoMinimo },
    { rotulo: "Máximo", valor: textoMaximo, mudar: setTextoMaximo },
  ];

  return (
    <FolhaInferior titulo="Faixa de preço" onFechar={onFechar}>
      <View className="flex-row">
        {campos.map((campo, indice) => (
          <View
            key={campo.rotulo}
            className={`flex-1 ${indice === 0 ? "mr-3" : ""}`}
          >
            <Text className="text-xs font-bold text-[#555] mb-2">
              {campo.rotulo}
            </Text>
            <View className="flex-row items-center bg-[#F2F5F9] rounded-xl px-4 py-3">
              <Text className="text-sm font-bold text-[#00995D] mr-2">R$</Text>
              <TextInput
                className="flex-1 text-base font-bold text-[#111] p-0"
                placeholder="0,00"
                placeholderTextColor="#A0AAB2"
                keyboardType="numeric"
                value={campo.valor}
                onChangeText={campo.mudar}
              />
            </View>
          </View>
        ))}
      </View>
      {erro ? (
        <Text className="text-[#D32F2F] text-xs font-bold mt-3">{erro}</Text>
      ) : null}
      <View className="mt-5">
        <Botao titulo="Aplicar" icone="check" onPress={aplicar} />
      </View>
      <TouchableOpacity
        className="items-center py-3 mt-1"
        onPress={() => onAplicar(null, null)}
      >
        <Text className="text-xs font-bold text-[#6D7A70]">Limpar preço</Text>
      </TouchableOpacity>
    </FolhaInferior>
  );
}

import { useFocusEffect } from "expo-router";
import { useCallback } from "react";

export function useAtualizacaoPeriodica(
  atualizar: () => void,
  intervalo: number,
) {
  useFocusEffect(
    useCallback(() => {
      atualizar();
      const temporizador = setInterval(atualizar, intervalo);
      return () => clearInterval(temporizador);
    }, [atualizar, intervalo]),
  );
}

import { MaterialIcons } from "@expo/vector-icons";
import { ReactNode } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface FolhaInferiorProps {
  titulo: string;
  onFechar: () => void;
  children: ReactNode;
}

export function FolhaInferior({
  titulo,
  onFechar,
  children,
}: FolhaInferiorProps) {
  const insets = useSafeAreaInsets();

  return (
    <Modal visible transparent animationType="slide" onRequestClose={onFechar}>
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        <View className="flex-1 bg-black/50 justify-end">
          <View
            className="bg-white rounded-t-3xl px-5 pt-5"
            style={{ paddingBottom: Math.max(insets.bottom, 16) }}
          >
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-lg font-black text-[#111]">{titulo}</Text>
              <TouchableOpacity onPress={onFechar} className="p-1">
                <MaterialIcons name="close" size={22} color="#6D7A70" />
              </TouchableOpacity>
            </View>
            {children}
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

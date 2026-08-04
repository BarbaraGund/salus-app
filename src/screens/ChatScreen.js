import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import colors from "../theme/colors";
import { getBotReply, SUGGESTED_QUESTIONS } from "../services/chatBot";

const INITIAL_MESSAGES = [
  {
    id: "b0",
    from: "bot",
    text:
      "Olá 👋 Sou o assistente do Salus. Posso ajudar com dúvidas de saúde ou sobre como usar o app. Toque em uma sugestão abaixo ou digite sua pergunta.",
  },
];

const ACTION_LABELS = {
  hospital: "Ver hospitais no mapa →",
  checkin: "Ir para o Check-in →",
  map: "Abrir o Mapa →",
  appointment: "Agendar Consulta →",
  alerts: "Ver Alertas →",
};

export default function ChatScreen({ navigation }) {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const listRef = useRef(null);

  const sendText = (rawText) => {
    const text = (rawText ?? input).trim();
    if (!text) return;

    const userMsg = { id: `u${Date.now()}`, from: "user", text };
    const { text: botText, action } = getBotReply(text);
    const botMsg = { id: `b${Date.now()}`, from: "bot", text: botText, action };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
  };

  const handleAction = (action) => {
    switch (action) {
      case "hospital":
      case "map":
        navigation.navigate("Main", { screen: "Mapa" });
        break;
      case "checkin":
        navigation.navigate("Main", {
          screen: "Início",
          params: { screen: "Monitoring" },
        });
        break;
      case "appointment":
        navigation.navigate("Main", {
          screen: "Perfil",
          params: { screen: "BookAppointment" },
        });
        break;
      case "alerts":
        navigation.navigate("Main", { screen: "Alertas" });
        break;
      default:
        break;
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={80}
    >
      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <View
            style={[
              styles.bubble,
              item.from === "user" ? styles.userBubble : styles.botBubble,
            ]}
          >
            <Text
              style={item.from === "user" ? styles.userText : styles.botText}
            >
              {item.text}
            </Text>
            {item.action && ACTION_LABELS[item.action] && (
              <TouchableOpacity
                style={styles.actionLink}
                onPress={() => handleAction(item.action)}
              >
                <Text style={styles.actionLinkText}>{ACTION_LABELS[item.action]}</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      />

      <View style={styles.suggestionsWrapper}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 12, gap: 8 }}>
          {SUGGESTED_QUESTIONS.map((q, idx) => (
            <TouchableOpacity key={idx} style={styles.suggestionChip} onPress={() => sendText(q)}>
              <Text style={styles.suggestionText}>{q}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Digite sua pergunta..."
          placeholderTextColor={colors.textMuted}
          onSubmitEditing={() => sendText()}
          returnKeyType="send"
        />
        <TouchableOpacity style={styles.sendButton} onPress={() => sendText()}>
          <FontAwesome5 name="paper-plane" size={16} color="#fff" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  bubble: {
    maxWidth: "82%",
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
  },
  botBubble: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    alignSelf: "flex-start",
  },
  userBubble: {
    backgroundColor: colors.primary,
    alignSelf: "flex-end",
  },
  botText: { color: colors.textPrimary, fontSize: 13, lineHeight: 19 },
  userText: { color: "#fff", fontSize: 13, lineHeight: 19 },
  actionLink: { marginTop: 8 },
  actionLinkText: { color: colors.primary, fontWeight: "700", fontSize: 12 },
  suggestionsWrapper: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.white,
    paddingVertical: 10,
  },
  suggestionChip: {
    backgroundColor: colors.successBg,
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  suggestionText: { fontSize: 12, fontWeight: "600", color: colors.successText },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.white,
  },
  input: {
    flex: 1,
    backgroundColor: colors.background,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 13,
    marginRight: 10,
  },
  sendButton: {
    backgroundColor: colors.primary,
    width: 42,
    height: 42,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
});

import React, { useMemo, useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const PALETTE = [
  { name: "Blue", hex: "#3478F6" },
  { name: "Red", hex: "#F04452" },
  { name: "Purple", hex: "#A855F7" },
  { name: "Pink", hex: "#EC4899" },
  { name: "Green", hex: "#22C55E" },
  { name: "Cyan", hex: "#06B6D4" }
];

export default function ChatInput({ onSend }) {
  const [message, setMessage] = useState("");
  const [glow, setGlow] = useState(PALETTE[0].hex);
  const [pickerVisible, setPickerVisible] = useState(false);
  const empty = message.trim().length === 0;
  const gradientColors = useMemo(
    () => [glow + "00", glow + "A8", glow + "00"],
    [glow]
  );

  function showPicker() {
    if (empty) setPickerVisible(true);
  }

  function sendMessage() {
    const value = message.trim();
    if (!value) return;
    if (typeof onSend === "function") onSend(value);
    setMessage("");
    setPickerVisible(false);
  }

  return (
    <View>
      {pickerVisible && empty ? (
        <View style={styles.palette}>
          {PALETTE.map((item) => (
            <Pressable
              key={item.name}
              onPress={() => { setGlow(item.hex); setPickerVisible(false); }}
              style={[
                styles.swatch,
                { backgroundColor: item.hex, borderWidth: glow === item.hex ? 3 : 1 }
              ]}
              accessibilityRole="button"
              accessibilityLabel={`Select ${item.name} glow`}
            />
          ))}
          <Pressable onPress={() => setPickerVisible(false)} hitSlop={8}>
            <Text style={styles.close}>×</Text>
          </Pressable>
        </View>
      ) : null}

      <View style={styles.inputShell}>
        <View pointerEvents="none" style={styles.glowArea}>
          <LinearGradient
            colors={gradientColors}
            start={{ x: 0, y: 1 }}
            end={{ x: 1, y: 0 }}
            style={styles.glowBeam}
          />
        </View>

        <Pressable
          onLongPress={showPicker}
          delayLongPress={7000}
          disabled={!empty}
          style={styles.colorHoldTarget}
          accessibilityRole="button"
          accessibilityLabel="Hold for seven seconds to change glow color when the message box is empty"
        >
          <Text style={styles.plus}>＋</Text>
        </Pressable>

        <TextInput
          value={message}
          onChangeText={(value) => {
            setMessage(value);
            if (value.trim().length > 0) setPickerVisible(false);
          }}
          placeholder="Message Hicso Zim"
          placeholderTextColor="#9DA2B2"
          style={styles.textInput}
          returnKeyType="send"
          onSubmitEditing={sendMessage}
          accessibilityLabel="Message"
        />

        <Pressable onPress={sendMessage} style={styles.sendButton} accessibilityRole="button" accessibilityLabel="Send">
          <Text style={styles.sendGlyph}>{empty ? "⌁" : "➤"}</Text>
        </Pressable>
      </View>
      <Text style={styles.hint}>৭ সেকেন্ড ধরে রাখুন — শুধু খালি বক্সে Glow Color বদলানো যাবে।</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  inputShell: {
    minHeight: 58,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "#454A59",
    backgroundColor: "#20232D",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 9,
    overflow: "hidden"
  },
  glowArea: {
    position: "absolute",
    right: 7,
    bottom: 0,
    width: "48%",
    height: 19,
    overflow: "hidden",
    borderBottomRightRadius: 26,
    opacity: 0.95
  },
  glowBeam: {
    position: "absolute",
    right: -8,
    bottom: -13,
    width: "112%",
    height: 28,
    transform: [{ rotate: "-12deg" }]
  },
  colorHoldTarget: {
    width: 38,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2
  },
  plus: { color: "#F5F6FA", fontSize: 29, lineHeight: 34 },
  textInput: {
    flex: 1,
    minWidth: 0,
    color: "#FFFFFF",
    fontSize: 15,
    paddingHorizontal: 8,
    paddingVertical: 12,
    zIndex: 2
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#3478F6",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2
  },
  sendGlyph: { color: "#FFFFFF", fontSize: 20, fontWeight: "800" },
  palette: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 12,
    marginBottom: 9,
    backgroundColor: "#20232D",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS_BORDER
  },
  swatch: { width: 27, height: 27, borderRadius: 14, borderColor: "#FFFFFF" },
  close: { color: "#FFFFFF", fontSize: 22, paddingHorizontal: 4 },
  hint: { color: "#777D8D", fontSize: 10, marginTop: 6, textAlign: "center" }
});

const COLORS_BORDER = "#343949";

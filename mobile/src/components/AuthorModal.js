import React from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";

export default function AuthorModal({
  visible,
  authorName,
  authorBio,
  poems,
  palette,
  onClose,
  onSelectPoem,
}) {
  return (
    <Modal visible={visible} animationType="fade" transparent onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View
          style={[
            styles.dialog,
            { backgroundColor: palette.surface, borderColor: palette.border },
          ]}
        >
          <View style={styles.headerRow}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.kicker, { color: palette.accent }]}>
                CONTRIBUTOR PROFILE
              </Text>
              <Text style={[styles.name, { color: palette.text }]}>{authorName}</Text>
            </View>
            <TouchableOpacity
              style={[styles.closeBtn, { borderColor: palette.border }]}
              onPress={onClose}
            >
              <Text style={{ color: palette.textMuted, fontSize: 13 }}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={{ maxHeight: 420 }} showsVerticalScrollIndicator={false}>
            <Text style={[styles.bio, { color: palette.textMuted }]}>{authorBio}</Text>

            <Text style={[styles.worksLabel, { color: palette.accent }]}>
              WORKS IN THIS ANTHOLOGY
            </Text>

            {poems.map((p) => (
              <TouchableOpacity
                key={p.id}
                style={[styles.poemItem, { borderColor: palette.border, backgroundColor: palette.bg }]}
                onPress={() => {
                  onClose();
                  onSelectPoem(p);
                }}
              >
                <Text style={[styles.poemTitle, { color: palette.text }]}>{p.title}</Text>
                <Text style={[styles.poemMeta, { color: palette.textMuted }]}>
                  {p.year} · <Text style={{ color: p.moodPalette.accent }}>{p.mood}</Text> ·{" "}
                  {p.readTime}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(5,4,3,0.78)",
    justifyContent: "center",
    padding: 20,
  },
  dialog: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 22,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 10,
  },
  kicker: {
    fontFamily: "JetBrainsMono_400Regular",
    fontSize: 10,
    letterSpacing: 1.8,
    marginBottom: 4,
  },
  name: {
    fontFamily: "IMFellEnglish_400Regular",
    fontSize: 28,
    lineHeight: 32,
  },
  closeBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  bio: {
    fontFamily: "CormorantGaramond_400Regular",
    fontSize: 18,
    lineHeight: 26,
    marginBottom: 20,
  },
  worksLabel: {
    fontFamily: "JetBrainsMono_400Regular",
    fontSize: 10,
    letterSpacing: 1.5,
    marginBottom: 10,
  },
  poemItem: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  poemTitle: {
    fontFamily: "CormorantGaramond_500Medium",
    fontSize: 20,
    marginBottom: 2,
  },
  poemMeta: {
    fontFamily: "JetBrainsMono_400Regular",
    fontSize: 10,
  },
});

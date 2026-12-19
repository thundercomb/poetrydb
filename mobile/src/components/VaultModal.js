import React from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Share,
  StyleSheet,
} from "react-native";

export default function VaultModal({
  visible,
  highlights,
  palette,
  onClose,
  onRemove,
  onOpenPoemById,
}) {
  const groups = {};
  highlights.forEach((h) => {
    if (!groups[h.poemId]) {
      groups[h.poemId] = { poemId: h.poemId, title: h.title, author: h.author, items: [] };
    }
    groups[h.poemId].items.push(h);
  });

  const handleShare = async (item) => {
    try {
      await Share.share({
        message: `"${item.text}" — ${item.author}, ${item.title}`,
      });
    } catch {
      // User dismissed share sheet
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View
          style={[
            styles.sheet,
            { backgroundColor: palette.surface, borderColor: palette.border },
          ]}
        >
          <View style={[styles.header, { borderBottomColor: palette.border }]}>
            <Text style={[styles.title, { color: palette.accent }]}>
              HIGHLIGHTS VAULT ({highlights.length})
            </Text>
            <TouchableOpacity
              style={[styles.closeBtn, { borderColor: palette.border }]}
              onPress={onClose}
            >
              <Text style={{ color: palette.textMuted, fontSize: 13 }}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
            {highlights.length === 0 ? (
              <Text style={[styles.empty, { color: palette.textMuted }]}>
                No lines pinned yet. Tap any verse while reading to save it to your commonplace vault.
              </Text>
            ) : (
              Object.values(groups).map((group) => (
                <View
                  key={group.poemId}
                  style={[styles.group, { borderBottomColor: palette.border }]}
                >
                  <TouchableOpacity
                    onPress={() => {
                      onClose();
                      onOpenPoemById(group.poemId);
                    }}
                  >
                    <Text style={[styles.groupHeader, { color: palette.accent }]}>
                      {group.title.toUpperCase()} — {group.author.toUpperCase()} ↗
                    </Text>
                  </TouchableOpacity>

                  {group.items.map((item) => (
                    <View
                      key={item.key}
                      style={[
                        styles.quoteCard,
                        { borderColor: palette.border, backgroundColor: palette.bg },
                      ]}
                    >
                      <Text style={[styles.quoteText, { color: palette.text }]}>
                        “{item.text}”
                      </Text>
                      <View style={styles.actions}>
                        <TouchableOpacity
                          style={[styles.miniBtn, { borderColor: palette.border }]}
                          onPress={() => handleShare(item)}
                        >
                          <Text style={[styles.miniText, { color: palette.textMuted }]}>
                            SHARE CITATION
                          </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={[styles.miniBtn, { borderColor: palette.border }]}
                          onPress={() => onRemove(item.key)}
                        >
                          <Text style={[styles.miniText, { color: palette.textMuted }]}>
                            REMOVE
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  ))}
                </View>
              ))
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(5,4,3,0.72)",
    justifyContent: "flex-end",
  },
  sheet: {
    height: "82%",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    borderTopWidth: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  title: {
    fontFamily: "JetBrainsMono_400Regular",
    fontSize: 11,
    letterSpacing: 1.8,
  },
  closeBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  body: { padding: 20, paddingBottom: 48 },
  empty: {
    fontFamily: "CormorantGaramond_400Regular_Italic",
    fontSize: 19,
    lineHeight: 26,
    marginTop: 20,
  },
  group: {
    marginBottom: 22,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  groupHeader: {
    fontFamily: "JetBrainsMono_400Regular",
    fontSize: 10,
    letterSpacing: 1.2,
    marginBottom: 10,
  },
  quoteCard: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 14,
    marginBottom: 10,
  },
  quoteText: {
    fontFamily: "CormorantGaramond_400Regular_Italic",
    fontSize: 19,
    lineHeight: 26,
    marginBottom: 12,
  },
  actions: { flexDirection: "row", gap: 8 },
  miniBtn: {
    borderWidth: 1,
    borderRadius: 999,
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  miniText: {
    fontFamily: "JetBrainsMono_400Regular",
    fontSize: 9,
    letterSpacing: 0.9,
  },
});

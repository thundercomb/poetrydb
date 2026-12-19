import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ScrollView,
  StyleSheet,
  Modal,
} from "react-native";
import * as Haptics from "expo-haptics";
import { CURATED_MOODS } from "../data/anthology";

export default function HubScreen({
  poems,
  allAuthors,
  dbConnected,
  palette,
  searchQuery,
  onSearchChange,
  selectedAuthor,
  onSelectAuthor,
  selectedMood,
  onSelectMood,
  onOpenPoem,
  onOpenAuthor,
  onSerendipity,
}) {
  const [viewMode, setViewMode] = useState("list"); // 'list' | 'cards'
  const [authorPickerOpen, setAuthorPickerOpen] = useState(false);

  const renderListItem = ({ item, index }) => (
    <TouchableOpacity
      activeOpacity={0.78}
      style={[styles.row, { borderBottomColor: palette.border }]}
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onOpenPoem(item);
      }}
      accessibilityRole="button"
      accessibilityLabel={`Read ${item.title} by ${item.author}`}
    >
      <Text style={[styles.rowIndex, { color: palette.textDim }]}>
        {String(index + 1).padStart(2, "0")}
      </Text>
      <View style={styles.rowBody}>
        <Text style={[styles.rowTitle, { color: palette.text }]} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={[styles.rowSnippet, { color: palette.textMuted }]} numberOfLines={1}>
          “{item.stanzas[0]?.[0] || ""}”
        </Text>
        <View style={styles.rowMetaRow}>
          <TouchableOpacity
            onPress={() => onOpenAuthor(item.author)}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text style={[styles.authorLink, { color: item.moodPalette.accent }]}>
              {item.author} ↗
            </Text>
          </TouchableOpacity>
          <Text style={[styles.metaText, { color: palette.textDim }]}>
            {item.year} · {item.readTime}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderCardItem = ({ item, index }) => (
    <TouchableOpacity
      activeOpacity={0.82}
      style={[
        styles.card,
        {
          backgroundColor: item.moodPalette.surface,
          borderColor: item.moodPalette.border,
        },
      ]}
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onOpenPoem(item);
      }}
      accessibilityRole="button"
      accessibilityLabel={`Read ${item.title} by ${item.author}`}
    >
      <View style={[styles.cardInnerBorder, { borderColor: "rgba(212,169,106,0.12)" }]}>
        <View style={styles.cardTop}>
          <Text style={[styles.metaText, { color: palette.textDim }]}>
            {String(index + 1).padStart(2, "0")} // {item.year}
          </Text>
          <Text style={[styles.metaText, { color: item.moodPalette.accent }]}>
            {item.mood}
          </Text>
        </View>

        <View style={styles.cardMiddle}>
          <Text style={[styles.cardTitle, { color: palette.text }]}>{item.title}</Text>
          <Text style={[styles.cardExcerpt, { color: palette.textMuted }]} numberOfLines={3}>
            “{item.stanzas[0]?.[0] || ""}
            {item.stanzas[0]?.[1] ? `\n${item.stanzas[0][1]}` : ""}”
          </Text>
        </View>

        <View style={[styles.cardFooter, { borderTopColor: palette.border }]}>
          <TouchableOpacity onPress={() => onOpenAuthor(item.author)}>
            <Text style={[styles.authorLink, { color: item.moodPalette.accent }]}>
              {item.author} ↗
            </Text>
          </TouchableOpacity>
          <Text style={[styles.metaText, { color: palette.textDim }]}>{item.readTime}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const ListHeader = (
    <View style={styles.headerWrap}>
      <Text style={[styles.kicker, { color: palette.accent }]}>
        ❦  FOLIO IV — NOCTURNAL & EPISTOLARY VERSE
      </Text>
      <Text style={[styles.heroTitle, { color: palette.text }]}>
        A Cabinet of <Text style={[styles.heroItalic, { color: palette.accent }]}>Quiet</Text>{" "}
        Illuminations
      </Text>
      <Text style={[styles.heroSub, { color: palette.textMuted }]}>
        Candlelit broadsides and timeless verse. Tap any line while reading to pin it to your commonplace vault.
      </Text>

      <View style={styles.actionsRow}>
        <TouchableOpacity
          style={[styles.serendipityBtn, { borderColor: palette.accent, backgroundColor: palette.surface }]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            onSerendipity();
          }}
        >
          <Text style={[styles.serendipityText, { color: palette.text }]}>✦  SERENDIPITY</Text>
        </TouchableOpacity>

        <View style={styles.statusWrap}>
          <Text style={[styles.metaText, { color: dbConnected ? palette.accent : palette.textDim }]}>
            {dbConnected ? "● poetrydb.org" : "○ Local Salon"}
          </Text>
          <Text style={[styles.metaText, { color: palette.textDim }]}>
            {String(poems.length).padStart(2, "0")} Poems
          </Text>
        </View>
      </View>

      {/* Search + Author + View Toggle */}
      <View style={[styles.toolbar, { borderTopColor: palette.border, borderBottomColor: palette.border }]}>
        <TextInput
          value={searchQuery}
          onChangeText={onSearchChange}
          placeholder="Search title, author, or verse..."
          placeholderTextColor={palette.textDim}
          style={[
            styles.searchInput,
            {
              color: palette.text,
              borderColor: palette.border,
              backgroundColor: palette.surface,
            },
          ]}
          returnKeyType="search"
        />

        <View style={styles.controlsRow}>
          <TouchableOpacity
            style={[styles.pillBtn, { borderColor: palette.border, backgroundColor: palette.surface }]}
            onPress={() => setAuthorPickerOpen(true)}
          >
            <Text style={[styles.pillText, { color: palette.textMuted }]} numberOfLines={1}>
              {selectedAuthor === "all" ? "All Authors ▾" : `${selectedAuthor} ▾`}
            </Text>
          </TouchableOpacity>

          <View style={[styles.toggleGroup, { borderColor: palette.border }]}>
            <TouchableOpacity
              style={[
                styles.toggleBtn,
                viewMode === "list" && { backgroundColor: palette.accent },
              ]}
              onPress={() => setViewMode("list")}
            >
              <Text
                style={[
                  styles.toggleText,
                  { color: viewMode === "list" ? "#110f0d" : palette.textMuted },
                ]}
              >
                INDEX
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.toggleBtn,
                viewMode === "cards" && { backgroundColor: palette.accent },
              ]}
              onPress={() => setViewMode("cards")}
            >
              <Text
                style={[
                  styles.toggleText,
                  { color: viewMode === "cards" ? "#110f0d" : palette.textMuted },
                ]}
              >
                GALLERY
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.moodScroll}>
          <TouchableOpacity
            style={[
              styles.moodPill,
              {
                borderColor: selectedMood === "all" ? palette.accent : palette.border,
                backgroundColor: selectedMood === "all" ? palette.surfaceElevated : "transparent",
              },
            ]}
            onPress={() => onSelectMood("all")}
          >
            <Text style={[styles.pillText, { color: palette.text }]}>All Moods</Text>
          </TouchableOpacity>
          {CURATED_MOODS.map((m) => {
            const active = selectedMood === m.mood;
            return (
              <TouchableOpacity
                key={m.mood}
                style={[
                  styles.moodPill,
                  {
                    borderColor: active ? m.moodPalette.accent : palette.border,
                    backgroundColor: active ? palette.surfaceElevated : "transparent",
                  },
                ]}
                onPress={() => onSelectMood(m.mood)}
              >
                <View style={[styles.swatch, { backgroundColor: m.moodPalette.accent }]} />
                <Text style={[styles.pillText, { color: active ? palette.text : palette.textMuted }]}>
                  {m.mood}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={poems}
        key={viewMode}
        keyExtractor={(item) => item.id}
        renderItem={viewMode === "list" ? renderListItem : renderCardItem}
        ListHeaderComponent={ListHeader}
        ListEmptyComponent={
          <Text style={[styles.emptyText, { color: palette.textMuted }]}>
            No poems match that quiet query. Try clearing a filter.
          </Text>
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      {/* Author Filter Picker Modal */}
      <Modal
        visible={authorPickerOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setAuthorPickerOpen(false)}
      >
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPress={() => setAuthorPickerOpen(false)}
        >
          <View
            style={[
              styles.pickerBox,
              { backgroundColor: palette.surface, borderColor: palette.border },
            ]}
          >
            <Text style={[styles.kicker, { color: palette.accent, marginBottom: 12 }]}>
              SELECT VOICE
            </Text>
            <ScrollView style={{ maxHeight: 360 }}>
              <TouchableOpacity
                style={[styles.pickerRow, { borderBottomColor: palette.border }]}
                onPress={() => {
                  onSelectAuthor("all");
                  setAuthorPickerOpen(false);
                }}
              >
                <Text style={[styles.pickerText, { color: palette.text }]}>All Authors</Text>
              </TouchableOpacity>
              {allAuthors.map((author) => (
                <TouchableOpacity
                  key={author}
                  style={[styles.pickerRow, { borderBottomColor: palette.border }]}
                  onPress={() => {
                    onSelectAuthor(author);
                    setAuthorPickerOpen(false);
                  }}
                >
                  <Text
                    style={[
                      styles.pickerText,
                      { color: selectedAuthor === author ? palette.accent : palette.text },
                    ]}
                  >
                    {author}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  listContent: { paddingHorizontal: 20, paddingBottom: 100 },
  headerWrap: { paddingTop: 18, paddingBottom: 8 },
  kicker: {
    fontFamily: "JetBrainsMono_400Regular",
    fontSize: 10,
    letterSpacing: 2.2,
    marginBottom: 10,
  },
  heroTitle: {
    fontFamily: "IMFellEnglish_400Regular",
    fontSize: 38,
    lineHeight: 42,
  },
  heroItalic: {
    fontFamily: "IMFellEnglish_400Regular_Italic",
  },
  heroSub: {
    fontFamily: "CormorantGaramond_400Regular",
    fontSize: 18,
    lineHeight: 25,
    marginTop: 10,
  },
  actionsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 18,
    marginBottom: 18,
  },
  serendipityBtn: {
    borderWidth: 1,
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 18,
  },
  serendipityText: {
    fontFamily: "JetBrainsMono_400Regular",
    fontSize: 11,
    letterSpacing: 1.5,
  },
  statusWrap: { alignItems: "flex-end", gap: 3 },
  toolbar: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
    paddingVertical: 14,
    gap: 12,
  },
  searchInput: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontFamily: "JetBrainsMono_400Regular",
    fontSize: 12,
  },
  controlsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
  },
  pillBtn: {
    borderWidth: 1,
    borderRadius: 999,
    paddingVertical: 7,
    paddingHorizontal: 14,
    maxWidth: "56%",
  },
  pillText: {
    fontFamily: "JetBrainsMono_400Regular",
    fontSize: 11,
  },
  toggleGroup: {
    flexDirection: "row",
    borderWidth: 1,
    borderRadius: 999,
    padding: 2,
  },
  toggleBtn: {
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 999,
  },
  toggleText: {
    fontFamily: "JetBrainsMono_400Regular",
    fontSize: 10,
    letterSpacing: 1,
  },
  moodScroll: { flexGrow: 0 },
  moodPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderWidth: 1,
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginRight: 8,
  },
  swatch: { width: 7, height: 7, borderRadius: 4 },
  row: {
    flexDirection: "row",
    paddingVertical: 18,
    borderBottomWidth: 1,
    gap: 14,
  },
  rowIndex: {
    fontFamily: "JetBrainsMono_400Regular",
    fontSize: 11,
    paddingTop: 6,
  },
  rowBody: { flex: 1 },
  rowTitle: {
    fontFamily: "CormorantGaramond_500Medium",
    fontSize: 24,
    lineHeight: 28,
  },
  rowSnippet: {
    fontFamily: "CormorantGaramond_400Regular_Italic",
    fontSize: 16,
    marginTop: 4,
  },
  rowMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 8,
  },
  authorLink: {
    fontFamily: "JetBrainsMono_400Regular",
    fontSize: 11,
  },
  metaText: {
    fontFamily: "JetBrainsMono_400Regular",
    fontSize: 10,
    letterSpacing: 0.8,
  },
  card: {
    borderWidth: 1,
    borderRadius: 8,
    marginTop: 16,
    padding: 6,
  },
  cardInnerBorder: {
    borderWidth: 1,
    borderRadius: 5,
    padding: 16,
    minHeight: 210,
    justifyContent: "space-between",
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  cardMiddle: { marginVertical: 16 },
  cardTitle: {
    fontFamily: "IMFellEnglish_400Regular",
    fontSize: 24,
    lineHeight: 28,
    marginBottom: 8,
  },
  cardExcerpt: {
    fontFamily: "CormorantGaramond_400Regular_Italic",
    fontSize: 17,
    lineHeight: 23,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 12,
    borderTopWidth: 1,
  },
  emptyText: {
    fontFamily: "CormorantGaramond_400Regular_Italic",
    fontSize: 20,
    textAlign: "center",
    marginTop: 48,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(5,4,3,0.75)",
    justifyContent: "center",
    padding: 24,
  },
  pickerBox: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 20,
  },
  pickerRow: {
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  pickerText: {
    fontFamily: "CormorantGaramond_500Medium",
    fontSize: 20,
  },
});

import React, { useRef, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";
import * as Haptics from "expo-haptics";
import { toRoman } from "../data/anthology";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

export default function ReaderScreen({
  poem,
  allPoems,
  highlights,
  onToggleHighlight,
  onBack,
  onOpenPoem,
  onOpenAuthor,
}) {
  const scrollRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeStanza, setActiveStanza] = useState(0);
  const [stanzaOffsets, setStanzaOffsets] = useState({});
  const [openNotes, setOpenNotes] = useState({});

  const palette = poem.moodPalette;

  const handleScroll = (e) => {
    const { contentOffset, contentSize, layoutMeasurement } = e.nativeEvent;
    const maxScroll = Math.max(1, contentSize.height - layoutMeasurement.height);
    const pct = Math.min(1, Math.max(0, contentOffset.y / maxScroll));
    setScrollProgress(pct);

    const focalY = contentOffset.y + SCREEN_HEIGHT * 0.36;
    let closest = 0;
    let minDiff = Infinity;
    Object.entries(stanzaOffsets).forEach(([idx, y]) => {
      const diff = Math.abs(y - focalY);
      if (diff < minDiff) {
        minDiff = diff;
        closest = Number(idx);
      }
    });
    setActiveStanza(closest);
  };

  const toggleNote = (key) => {
    Haptics.selectionAsync();
    setOpenNotes((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const nextPoems = allPoems
    .filter((p) => p.id !== poem.id)
    .slice(0, 3);

  return (
    <View style={[styles.container, { backgroundColor: palette.bg }]}>
      {/* Top Glowing Progress Bar */}
      <View style={styles.progressTrack}>
        <View
          style={[
            styles.progressBar,
            { width: `${scrollProgress * 100}%`, backgroundColor: palette.accent },
          ]}
        />
      </View>

      <ScrollView
        ref={scrollRef}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => {
            Haptics.selectionAsync();
            onBack();
          }}
        >
          <Text style={[styles.backText, { color: palette.textMuted }]}>← BACK TO INDEX</Text>
        </TouchableOpacity>

        {/* Poem Header */}
        <View style={[styles.header, { borderBottomColor: palette.border }]}>
          <Text style={[styles.metaLine, { color: palette.accent }]}>
            {poem.mood.toUpperCase()} · {poem.year} · {poem.readTime.toUpperCase()}
          </Text>
          <Text style={[styles.title, { color: palette.text }]}>{poem.title}</Text>
          <TouchableOpacity onPress={() => onOpenAuthor(poem.author)}>
            <Text style={[styles.authorLink, { color: palette.textMuted }]}>
              By <Text style={{ color: palette.accent }}>{poem.author} ↗</Text>
            </Text>
          </TouchableOpacity>

          {poem.epigraph ? (
            <View style={[styles.epigraphBox, { borderLeftColor: palette.accent }]}>
              <Text style={[styles.epigraphText, { color: palette.textMuted }]}>
                {poem.epigraph}
              </Text>
            </View>
          ) : null}

          <Text style={[styles.tip, { color: palette.textDim }]}>
            Tap any verse to pin to your Vault · Tap ✦ for whisper notes
          </Text>
        </View>

        {/* Stanzas */}
        <View style={styles.stanzasWrap}>
          {poem.stanzas.map((lines, sIdx) => {
            const isFocal = sIdx === activeStanza;
            return (
              <View
                key={`${poem.id}-st-${sIdx}`}
                onLayout={(ev) => {
                  const y = ev.nativeEvent.layout.y;
                  setStanzaOffsets((prev) => ({ ...prev, [sIdx]: y }));
                }}
              >
                <View style={styles.stanzaBlock}>
                  <Text
                    style={[
                      styles.stanzaRoman,
                      { color: isFocal ? palette.accent : palette.textDim },
                    ]}
                  >
                    {toRoman(sIdx + 1)}
                  </Text>

                  <View style={styles.linesCol}>
                    {lines.map((lineText, lIdx) => {
                      const lineKey = `${poem.id}::${sIdx}-${lIdx}`;
                      const isHighlighted = highlights.some((h) => h.key === lineKey);
                      const annKey = `${sIdx}-${lIdx}`;
                      const annotation = poem.annotations?.[annKey];
                      const isFirstLineOfPoem = sIdx === 0 && lIdx === 0 && lineText.length > 1;

                      return (
                        <View key={lineKey} style={styles.lineWrap}>
                          <View style={styles.lineRow}>
                            <TouchableOpacity
                              activeOpacity={0.7}
                              onPress={() => {
                                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                                onToggleHighlight(poem, sIdx, lIdx, lineText);
                              }}
                              style={[
                                styles.lineTouchable,
                                isHighlighted && {
                                  borderBottomWidth: 1,
                                  borderBottomColor: palette.accent,
                                  backgroundColor: palette.glow,
                                },
                              ]}
                            >
                              {isFirstLineOfPoem ? (
                                <Text
                                  style={[
                                    styles.lineText,
                                    {
                                      color: palette.text,
                                      opacity: isFocal ? 1 : 0.72,
                                    },
                                  ]}
                                >
                                  <Text style={[styles.dropCap, { color: palette.accent }]}>
                                    {lineText.charAt(0)}
                                  </Text>
                                  {lineText.slice(1)}
                                </Text>
                              ) : (
                                <Text
                                  style={[
                                    styles.lineText,
                                    {
                                      color: palette.text,
                                      opacity: isFocal ? 1 : 0.68,
                                    },
                                  ]}
                                >
                                  {lineText}
                                </Text>
                              )}
                            </TouchableOpacity>

                            {annotation ? (
                              <TouchableOpacity
                                style={[
                                  styles.whisperBtn,
                                  {
                                    borderColor: palette.accent,
                                    backgroundColor: openNotes[annKey]
                                      ? palette.accent
                                      : "transparent",
                                  },
                                ]}
                                onPress={() => toggleNote(annKey)}
                              >
                                <Text
                                  style={{
                                    color: openNotes[annKey] ? "#110f0d" : palette.accent,
                                    fontSize: 10,
                                  }}
                                >
                                  ✦
                                </Text>
                              </TouchableOpacity>
                            ) : null}
                          </View>

                          {annotation && openNotes[annKey] ? (
                            <View
                              style={[
                                styles.whisperBox,
                                {
                                  borderLeftColor: palette.accent,
                                  backgroundColor: palette.surface,
                                },
                              ]}
                            >
                              <Text style={[styles.whisperText, { color: palette.textMuted }]}>
                                {annotation}
                              </Text>
                            </View>
                          ) : null}
                        </View>
                      );
                    })}
                  </View>
                </View>

                {sIdx < poem.stanzas.length - 1 ? (
                  <Text style={[styles.fleuron, { color: palette.accent }]}>❦</Text>
                ) : null}
              </View>
            );
          })}
        </View>

        {/* End-of-Poem Colophon & Handoff */}
        <View style={[styles.handoff, { borderTopColor: palette.border }]}>
          <Text style={[styles.colophon, { color: palette.textMuted }]}>
            “{poem.title}” — {poem.author}, {poem.year}
          </Text>

          <View style={styles.handoffBtns}>
            <TouchableOpacity
              style={[styles.pillBtn, { borderColor: palette.border, backgroundColor: palette.surface }]}
              onPress={() => scrollRef.current?.scrollTo({ y: 0, animated: true })}
            >
              <Text style={[styles.pillText, { color: palette.text }]}>↻ READ AGAIN</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.pillBtn, { borderColor: palette.border, backgroundColor: palette.surface }]}
              onPress={onBack}
            >
              <Text style={[styles.pillText, { color: palette.text }]}>← BACK TO INDEX</Text>
            </TouchableOpacity>
          </View>

          <Text style={[styles.nextHeading, { color: palette.accent }]}>NEXT IN THE MOOD</Text>
          <View style={styles.nextGrid}>
            {nextPoems.map((np) => (
              <TouchableOpacity
                key={np.id}
                style={[
                  styles.nextCard,
                  { borderColor: palette.border, backgroundColor: palette.surface },
                ]}
                onPress={() => {
                  Haptics.selectionAsync();
                  scrollRef.current?.scrollTo({ y: 0, animated: false });
                  onOpenPoem(np);
                }}
              >
                <Text style={[styles.nextMood, { color: np.moodPalette.accent }]}>
                  {np.mood.toUpperCase()}
                </Text>
                <Text style={[styles.nextTitle, { color: palette.text }]}>{np.title}</Text>
                <Text style={[styles.nextAuthor, { color: palette.textMuted }]}>
                  {np.author} · {np.readTime}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Floating Stanza Pill */}
      <View
        style={[
          styles.floatingCounter,
          { backgroundColor: palette.surface, borderColor: palette.border },
        ]}
      >
        <Text style={[styles.counterText, { color: palette.textMuted }]}>
          STANZA <Text style={{ color: palette.accent }}>{toRoman(activeStanza + 1)}</Text> /{" "}
          {toRoman(poem.stanzas.length)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  progressTrack: {
    height: 2,
    width: "100%",
    backgroundColor: "transparent",
  },
  progressBar: { height: 2 },
  scrollContent: {
    paddingHorizontal: 22,
    paddingTop: 14,
    paddingBottom: 110,
  },
  backBtn: { marginBottom: 22 },
  backText: {
    fontFamily: "JetBrainsMono_400Regular",
    fontSize: 11,
    letterSpacing: 1.5,
  },
  header: {
    paddingBottom: 24,
    borderBottomWidth: 1,
    marginBottom: 32,
  },
  metaLine: {
    fontFamily: "JetBrainsMono_400Regular",
    fontSize: 10,
    letterSpacing: 1.5,
    marginBottom: 10,
  },
  title: {
    fontFamily: "IMFellEnglish_400Regular",
    fontSize: 34,
    lineHeight: 39,
    marginBottom: 12,
  },
  authorLink: {
    fontFamily: "JetBrainsMono_400Regular",
    fontSize: 12,
  },
  epigraphBox: {
    marginTop: 18,
    paddingLeft: 14,
    borderLeftWidth: 1.5,
  },
  epigraphText: {
    fontFamily: "CormorantGaramond_400Regular_Italic",
    fontSize: 18,
    lineHeight: 24,
  },
  tip: {
    fontFamily: "JetBrainsMono_400Regular",
    fontSize: 10,
    marginTop: 16,
  },
  stanzasWrap: { gap: 28 },
  stanzaBlock: { gap: 8 },
  stanzaRoman: {
    fontFamily: "IMFellEnglish_400Regular_Italic",
    fontSize: 16,
    letterSpacing: 1.5,
  },
  linesCol: { gap: 8 },
  lineWrap: { gap: 6 },
  lineRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
  },
  lineTouchable: {
    borderRadius: 3,
    paddingVertical: 1,
    paddingHorizontal: 2,
    flexShrink: 1,
  },
  lineText: {
    fontFamily: "CormorantGaramond_400Regular",
    fontSize: 22,
    lineHeight: 32,
  },
  dropCap: {
    fontFamily: "IMFellEnglish_400Regular",
    fontSize: 34,
    lineHeight: 36,
  },
  whisperBtn: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  whisperBox: {
    borderLeftWidth: 2,
    padding: 10,
    marginTop: 4,
    borderRadius: 4,
  },
  whisperText: {
    fontFamily: "JetBrainsMono_400Regular",
    fontSize: 11,
    lineHeight: 17,
  },
  fleuron: {
    textAlign: "center",
    fontSize: 16,
    opacity: 0.5,
    marginTop: 22,
  },
  handoff: {
    marginTop: 44,
    paddingTop: 28,
    borderTopWidth: 1,
  },
  colophon: {
    fontFamily: "CormorantGaramond_400Regular_Italic",
    fontSize: 19,
    marginBottom: 18,
  },
  handoffBtns: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 32,
  },
  pillBtn: {
    borderWidth: 1,
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  pillText: {
    fontFamily: "JetBrainsMono_400Regular",
    fontSize: 10,
    letterSpacing: 1,
  },
  nextHeading: {
    fontFamily: "JetBrainsMono_400Regular",
    fontSize: 10,
    letterSpacing: 1.8,
    marginBottom: 12,
  },
  nextGrid: { gap: 12 },
  nextCard: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 16,
  },
  nextMood: {
    fontFamily: "JetBrainsMono_400Regular",
    fontSize: 10,
    letterSpacing: 1.2,
    marginBottom: 6,
  },
  nextTitle: {
    fontFamily: "IMFellEnglish_400Regular",
    fontSize: 21,
    marginBottom: 4,
  },
  nextAuthor: {
    fontFamily: "JetBrainsMono_400Regular",
    fontSize: 11,
  },
  floatingCounter: {
    position: "absolute",
    right: 18,
    bottom: 24,
    borderWidth: 1,
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  counterText: {
    fontFamily: "JetBrainsMono_400Regular",
    fontSize: 10,
    letterSpacing: 1.4,
  },
});

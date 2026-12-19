import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  useFonts,
  IMFellEnglish_400Regular,
  IMFellEnglish_400Regular_Italic,
} from "@expo-google-fonts/im-fell-english";
import {
  CormorantGaramond_400Regular,
  CormorantGaramond_400Regular_Italic,
  CormorantGaramond_500Medium,
} from "@expo-google-fonts/cormorant-garamond";
import { JetBrainsMono_400Regular } from "@expo-google-fonts/jetbrains-mono";

import {
  DEFAULT_PALETTE,
  LOCAL_ANTHOLOGY,
  fetchApiJson,
  normalizePoetryDbPoem,
} from "./src/data/anthology";
import HubScreen from "./src/components/HubScreen";
import ReaderScreen from "./src/components/ReaderScreen";
import VaultModal from "./src/components/VaultModal";
import AuthorModal from "./src/components/AuthorModal";

const VAULT_KEY = "nocturne_mobile_highlights_v1";

export default function App() {
  const [fontsLoaded] = useFonts({
    IMFellEnglish_400Regular,
    IMFellEnglish_400Regular_Italic,
    CormorantGaramond_400Regular,
    CormorantGaramond_400Regular_Italic,
    CormorantGaramond_500Medium,
    JetBrainsMono_400Regular,
  });

  const [poems, setPoems] = useState(LOCAL_ANTHOLOGY);
  const [allAuthors, setAllAuthors] = useState([
    ...new Set(LOCAL_ANTHOLOGY.map((p) => p.author)),
  ]);
  const [dbConnected, setDbConnected] = useState(false);

  const [activePoem, setActivePoem] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAuthor, setSelectedAuthor] = useState("all");
  const [selectedMood, setSelectedMood] = useState("all");

  const [highlights, setHighlights] = useState([]);
  const [vaultOpen, setVaultOpen] = useState(false);
  const [authorModalState, setAuthorModalState] = useState({
    visible: false,
    name: "",
    bio: "",
    poems: [],
  });

  // Load Highlights Vault from AsyncStorage
  useEffect(() => {
    AsyncStorage.getItem(VAULT_KEY)
      .then((raw) => {
        if (raw) setHighlights(JSON.parse(raw));
      })
      .catch(() => {});
  }, []);

  // Hydrate from https://poetrydb.org
  useEffect(() => {
    let mounted = true;
    (async () => {
      const [authorsRes, randomRes] = await Promise.all([
        fetchApiJson("/author"),
        fetchApiJson("/random/6"),
      ]);
      if (!mounted) return;
      if (Array.isArray(randomRes) && randomRes.length > 0 && randomRes[0].lines) {
        setDbConnected(true);
        if (Array.isArray(authorsRes?.authors)) {
          setAllAuthors(authorsRes.authors);
        }
        setPoems(randomRes.map(normalizePoetryDbPoem));
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  // Debounced live title search against poetrydb.org
  useEffect(() => {
    const q = searchQuery.trim();
    if (!dbConnected || q.length < 3) return;
    const timer = setTimeout(async () => {
      const res = await fetchApiJson(`/title/${encodeURIComponent(q)}`);
      if (Array.isArray(res) && res.length > 0) {
        const incoming = res.map(normalizePoetryDbPoem);
        setPoems((prev) => {
          const map = new Map(prev.map((p) => [p.id, p]));
          incoming.forEach((p) => {
            if (!map.has(p.id)) map.set(p.id, p);
          });
          return Array.from(map.values());
        });
      }
    }, 350);
    return () => clearTimeout(timer);
  }, [searchQuery, dbConnected]);

  const handleSelectAuthor = async (author) => {
    setSelectedAuthor(author);
    if (dbConnected && author !== "all") {
      const res = await fetchApiJson(`/author/${encodeURIComponent(author)}:abs`);
      if (Array.isArray(res) && res.length > 0) {
        const incoming = res.map(normalizePoetryDbPoem);
        setPoems((prev) => {
          const map = new Map(prev.map((p) => [p.id, p]));
          incoming.forEach((p) => {
            if (!map.has(p.id)) map.set(p.id, p);
          });
          return Array.from(map.values());
        });
      }
    }
  };

  const filteredPoems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return poems.filter((p) => {
      if (selectedAuthor !== "all" && p.author !== selectedAuthor) return false;
      if (selectedMood !== "all" && p.mood !== selectedMood) return false;
      if (!q) return true;
      const inMeta =
        p.title.toLowerCase().includes(q) ||
        p.author.toLowerCase().includes(q) ||
        p.mood.toLowerCase().includes(q);
      const inLines = p.stanzas.some((st) =>
        st.some((line) => line.toLowerCase().includes(q))
      );
      return inMeta || inLines;
    });
  }, [poems, searchQuery, selectedAuthor, selectedMood]);

  const handleSerendipity = async () => {
    if (dbConnected) {
      const res = await fetchApiJson("/random");
      if (Array.isArray(res) && res.length > 0 && res[0].lines) {
        const poem = normalizePoetryDbPoem(res[0]);
        setPoems((prev) => (prev.some((p) => p.id === poem.id) ? prev : [poem, ...prev]));
        setActivePoem(poem);
        return;
      }
    }
    const pool = filteredPoems.length ? filteredPoems : poems;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) setActivePoem(pick);
  };

  const handleToggleHighlight = (poem, sIdx, lIdx, text) => {
    const key = `${poem.id}::${sIdx}-${lIdx}`;
    setHighlights((prev) => {
      const exists = prev.some((h) => h.key === key);
      const next = exists
        ? prev.filter((h) => h.key !== key)
        : [
            ...prev,
            {
              key,
              poemId: poem.id,
              title: poem.title,
              author: poem.author,
              text,
              savedAt: Date.now(),
            },
          ];
      AsyncStorage.setItem(VAULT_KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  };

  const handleRemoveHighlight = (key) => {
    setHighlights((prev) => {
      const next = prev.filter((h) => h.key !== key);
      AsyncStorage.setItem(VAULT_KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  };

  const handleOpenAuthor = async (authorName) => {
    const localWorks = poems.filter((p) => p.author === authorName);
    setAuthorModalState({
      visible: true,
      name: authorName,
      bio: localWorks[0]?.authorBio || `${authorName} — PoetryDB contributor.`,
      poems: localWorks,
    });

    if (dbConnected) {
      const worksRes = await fetchApiJson(`/author/${encodeURIComponent(authorName)}:abs`);
      if (Array.isArray(worksRes) && worksRes.length > 0) {
        const normalized = worksRes.map(normalizePoetryDbPoem);
        setPoems((prev) => {
          const map = new Map(prev.map((p) => [p.id, p]));
          normalized.forEach((p) => {
            if (!map.has(p.id)) map.set(p.id, p);
          });
          return Array.from(map.values());
        });
        setAuthorModalState((prev) => ({ ...prev, poems: normalized }));
      }
    }
  };

  const palette = activePoem ? activePoem.moodPalette : DEFAULT_PALETTE;

  if (!fontsLoaded) {
    return (
      <View style={[styles.loading, { backgroundColor: DEFAULT_PALETTE.bg }]}>
        <ActivityIndicator color={DEFAULT_PALETTE.accent} size="small" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={[styles.safe, { backgroundColor: palette.bg }]} edges={["top", "bottom"]}>
        <StatusBar style="light" />

        {/* Top Chrome */}
        <View style={[styles.topBar, { borderBottomColor: palette.border }]}>
          <TouchableOpacity
            style={styles.brand}
            onPress={() => setActivePoem(null)}
            accessibilityLabel="Return to Anthology Index"
          >
            <View style={[styles.brandDot, { backgroundColor: palette.accent }]} />
            <Text style={[styles.brandText, { color: palette.text }]}>
              POETRY DB
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.vaultBtn, { borderColor: palette.border, backgroundColor: palette.surface }]}
            onPress={() => setVaultOpen(true)}
          >
            <Text style={[styles.vaultText, { color: palette.textMuted }]}>VAULT</Text>
            <View style={[styles.badge, { backgroundColor: palette.accent }]}>
              <Text style={styles.badgeText}>{highlights.length}</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Main Screen */}
        {activePoem ? (
          <ReaderScreen
            poem={activePoem}
            allPoems={poems}
            highlights={highlights}
            onToggleHighlight={handleToggleHighlight}
            onBack={() => setActivePoem(null)}
            onOpenPoem={(p) => setActivePoem(p)}
            onOpenAuthor={handleOpenAuthor}
          />
        ) : (
          <HubScreen
            poems={filteredPoems}
            allAuthors={allAuthors}
            dbConnected={dbConnected}
            palette={palette}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedAuthor={selectedAuthor}
            onSelectAuthor={handleSelectAuthor}
            selectedMood={selectedMood}
            onSelectMood={setSelectedMood}
            onOpenPoem={(p) => setActivePoem(p)}
            onOpenAuthor={handleOpenAuthor}
            onSerendipity={handleSerendipity}
          />
        )}

        {/* Vault & Author Modals */}
        <VaultModal
          visible={vaultOpen}
          highlights={highlights}
          palette={palette}
          onClose={() => setVaultOpen(false)}
          onRemove={handleRemoveHighlight}
          onOpenPoemById={(id) => {
            const found = poems.find((p) => p.id === id);
            if (found) setActivePoem(found);
          }}
        />

        <AuthorModal
          visible={authorModalState.visible}
          authorName={authorModalState.name}
          authorBio={authorModalState.bio}
          poems={authorModalState.poems}
          palette={palette}
          onClose={() => setAuthorModalState((prev) => ({ ...prev, visible: false }))}
          onSelectPoem={(p) => setActivePoem(p)}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  loading: { flex: 1, alignItems: "center", justifyContent: "center" },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  brand: { flexDirection: "row", alignItems: "center", gap: 8 },
  brandDot: { width: 7, height: 7, borderRadius: 4 },
  brandText: {
    fontFamily: "JetBrainsMono_400Regular",
    fontSize: 11,
    letterSpacing: 1.8,
  },
  vaultBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderWidth: 1,
    borderRadius: 999,
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  vaultText: {
    fontFamily: "JetBrainsMono_400Regular",
    fontSize: 10,
    letterSpacing: 1,
  },
  badge: {
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  badgeText: {
    fontFamily: "JetBrainsMono_400Regular",
    fontSize: 10,
    color: "#110f0d",
    fontWeight: "600",
  },
});

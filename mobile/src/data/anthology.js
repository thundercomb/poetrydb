export const API_BASE = "https://poetrydb.org";

export const DEFAULT_PALETTE = {
  bg: "#110f0d",
  surface: "#181512",
  surfaceElevated: "#211c17",
  text: "#efe7d6",
  textMuted: "rgba(239, 231, 214, 0.66)",
  textDim: "rgba(239, 231, 214, 0.38)",
  border: "rgba(212, 169, 106, 0.18)",
  accent: "#d4a96a",
  glow: "rgba(212, 169, 106, 0.25)",
};

export const CURATED_MOODS = [
  {
    mood: "Candlelit Parchment",
    moodPalette: {
      bg: "#12100c",
      surface: "#1b1712",
      surfaceElevated: "#241f18",
      text: "#efe7d6",
      textMuted: "rgba(239, 231, 214, 0.66)",
      textDim: "rgba(239, 231, 214, 0.38)",
      border: "rgba(212, 169, 106, 0.2)",
      accent: "#d4a96a",
      glow: "rgba(212, 169, 106, 0.26)",
    },
  },
  {
    mood: "Sepia Rain",
    moodPalette: {
      bg: "#100c09",
      surface: "#1a140e",
      surfaceElevated: "#241b13",
      text: "#efe7d6",
      textMuted: "rgba(239, 231, 214, 0.66)",
      textDim: "rgba(239, 231, 214, 0.38)",
      border: "rgba(201, 139, 91, 0.2)",
      accent: "#c98b5b",
      glow: "rgba(201, 139, 91, 0.26)",
    },
  },
  {
    mood: "Pressed Lavender",
    moodPalette: {
      bg: "#110e15",
      surface: "#191520",
      surfaceElevated: "#231d2d",
      text: "#efe7d6",
      textMuted: "rgba(239, 231, 214, 0.66)",
      textDim: "rgba(239, 231, 214, 0.38)",
      border: "rgba(182, 154, 201, 0.2)",
      accent: "#b69ac9",
      glow: "rgba(182, 154, 201, 0.25)",
    },
  },
  {
    mood: "Hearth & Ember",
    moodPalette: {
      bg: "#140c0b",
      surface: "#1e1210",
      surfaceElevated: "#291815",
      text: "#efe7d6",
      textMuted: "rgba(239, 231, 214, 0.66)",
      textDim: "rgba(239, 231, 214, 0.38)",
      border: "rgba(217, 122, 92, 0.2)",
      accent: "#d97a5c",
      glow: "rgba(217, 122, 92, 0.26)",
    },
  },
  {
    mood: "Faded Daguerreotype",
    moodPalette: {
      bg: "#101011",
      surface: "#18181a",
      surfaceElevated: "#222225",
      text: "#efe7d6",
      textMuted: "rgba(239, 231, 214, 0.66)",
      textDim: "rgba(239, 231, 214, 0.38)",
      border: "rgba(207, 199, 180, 0.2)",
      accent: "#cfc7b4",
      glow: "rgba(207, 199, 180, 0.22)",
    },
  },
];

export const LOCAL_ANTHOLOGY = [
  {
    id: "cartography-of-rain",
    title: "Cartography of Rain on Obsidian",
    author: "Elena Vance",
    authorBio:
      "Elena Vance writes nocturnal elegies and architectural verse between Reykjavik and Lisbon. Her work studies how water, glass, and artificial light remember human footsteps.",
    year: "2024",
    readTime: "3 min read",
    mood: CURATED_MOODS[0].mood,
    moodPalette: CURATED_MOODS[0].moodPalette,
    epigraph: "“Every map is an argument against forgetting.” — Notebook fragment",
    stanzas: [
      [
        "At two in the morning the harbor forgets its own name,",
        "and the buoys begin their slow, metallic rosary.",
        "Rain draws silver meridians across the hood of a parked sedan,",
        "brief empires that dissolve before the streetlight blinks.",
      ],
      [
        "We stood beneath the awning of a shuttered pharmacy,",
        "counting the seconds between thunder and the neon hiss.",
        "You said the city looks truest when nobody is trying to sell it,",
        "when even the bridges are only speaking to the tide.",
      ],
      [
        "Inside the glass, mannequins wore last autumn’s wool",
        "with the patient posture of saints who survived a fire.",
        "Somewhere above us, a radiator knocked three times—",
        "an old code for: the water is rising, keep your shoes on.",
      ],
      [
        "When you finally turned your collar up against the squall,",
        "I realized we had walked three miles without a single landmark.",
        "Only wet slate, only the small compass of your breathing,",
        "pointing north toward whatever room would let us dry.",
      ],
    ],
    annotations: {
      "0-1": "Alternate reading from the 2023 broadside: 'and the bell-buoys keep their salt-rusted vigil.'",
      "2-2": "Whisper note: Refers to cast-iron steam pipes in older maritime boarding houses.",
      "3-2": "The repetition of 'only' slows the cadence before the final turn.",
    },
  },
  {
    id: "sodium-vapor-trams",
    title: "Sodium Vapor & Late Trams",
    author: "Julian Mercer",
    authorBio:
      "Julian Mercer is a former transit archivist and poet based in Prague. His collections trace late-shift workers, brass instruments, and the amber half-life of European winters.",
    year: "2023",
    readTime: "3 min read",
    mood: CURATED_MOODS[1].mood,
    moodPalette: CURATED_MOODS[1].moodPalette,
    epigraph: "For the 01:15 line from Smíchov to the river.",
    stanzas: [
      [
        "The last tram arrives like a lit aquarium",
        "skimming over cobblestones slick with chestnut oil.",
        "Inside, four strangers lean against scratched brass poles,",
        "each guarding a small, private climate of wet wool and cloves.",
      ],
      [
        "Overhead, the pantograph sparks blue—",
        "a sudden constellation trapped in copper wire.",
        "The baker’s apprentice sleeps with flour still in his eyebrows,",
        "his hands folded around an empty thermos.",
      ],
      [
        "Through the fogged pane, sodium lamps turn the river",
        "into hammered gold leaf beaten thin by oars.",
        "Nothing here is urgent anymore; even the clocktower",
        "drops its minutes one by one like coins into deep water.",
      ],
      [
        "At the terminus, the driver steps down to smoke,",
        "and the whole street smells of ozone and damp paper.",
        "We scatter into alleys that remember our boots,",
        "carrying a little borrowed warmth up four flights of stairs.",
      ],
    ],
    annotations: {
      "0-0": "The 'lit aquarium' motif recurs throughout Mercer's 2023 sequence Night Timetable.",
      "2-1": "Written on the back of a paper tram ticket during a November sleet storm.",
    },
  },
  {
    id: "observatory-at-dusk",
    title: "The Observatory at Dusk",
    author: "Soren Lindqvist",
    authorBio:
      "Soren Lindqvist studied astrophysics before turning to lyric poetry. He lives in Uppsala, writing about abandoned domes, lensmakers, and the violet hour between sunset and starlight.",
    year: "2025",
    readTime: "4 min read",
    mood: CURATED_MOODS[2].mood,
    moodPalette: CURATED_MOODS[2].moodPalette,
    epigraph: "“Light takes its time; we are always looking at an older room.”",
    stanzas: [
      [
        "The copper dome groans as it opens a slit to the east,",
        "a mechanical eyelid waking to the first bruised stars.",
        "Dust motes rise in the last slant of heather light,",
        "as if the air itself were practicing how to orbit.",
      ],
      [
        "Below the catwalk, brass gears hold their grease like honey.",
        "My grandfather polished this primary mirror for forty winters,",
        "teaching glass how to stay still while a planet turns",
        "underneath the weight of its own impatience.",
      ],
      [
        "You ask which star is dead already and which is only shy.",
        "I point to the violet seam where the horizon cools—",
        "the place where distance stops being a number",
        "and becomes a kind of tenderness.",
      ],
      [
        "By the time the shutters lock against the frost,",
        "our coats smell of cedar and old star charts.",
        "We walk downhill with pockets full of dark,",
        "letting the town’s small windows invent us again.",
      ],
    ],
    annotations: {
      "1-1": "Alternate reading: 'My grandfather ground this crown-glass for forty winters.'",
      "2-3": "Central thesis of the poem—celestial distance reframed as intimacy.",
    },
  },
  {
    id: "kiln-and-first-light",
    title: "Kiln & First Light",
    author: "Amara Okafor",
    authorBio:
      "Amara Okafor is a ceramicist and poet whose work bridges West African clay traditions and contemporary formalist verse. She teaches workshops in Lagos and London.",
    year: "2024",
    readTime: "3 min read",
    mood: CURATED_MOODS[3].mood,
    moodPalette: CURATED_MOODS[3].moodPalette,
    stanzas: [
      [
        "Before the roosters negotiate with the courtyard wall,",
        "the kiln is already cooling from white to pomegranate.",
        "I unlatch the brick door with gloved palms",
        "and let the trapped heat climb into the mango leaves.",
      ],
      [
        "Every bowl inside has survived a small volcano—",
        "ash glaze pooling like ambergris in the well,",
        "a hairline crack along one lip where the clay",
        "remembered the river faster than the fire.",
      ],
      [
        "Dawn arrives not as a trumpet, but as a thumbprint",
        "smudging charcoal off the horizon’s rim.",
        "Tea boils on the brazier; the sparrows argue",
        "over crumbs on the wedging table.",
      ],
      [
        "What we make in the dark does not ask for applause.",
        "It only asks to hold water without weeping,",
        "to sit warm in a stranger’s hands at breakfast,",
        "long after the smoke has left the yard.",
      ],
    ],
    annotations: {
      "0-1": "'Pomegranate' refers to the ~700°C dull-red glow during kiln cooling.",
    },
  },
  {
    id: "paperweights-in-winter",
    title: "Paperweights in Winter",
    author: "Elena Vance",
    authorBio:
      "Elena Vance writes nocturnal elegies and architectural verse between Reykjavik and Lisbon. Her work studies how water, glass, and artificial light remember human footsteps.",
    year: "2022",
    readTime: "2 min read",
    mood: CURATED_MOODS[4].mood,
    moodPalette: CURATED_MOODS[4].moodPalette,
    epigraph: "“Silence is not empty; it is full of answers.”",
    stanzas: [
      [
        "Snow simplifies the garden into an ink drawing—",
        "three birch trunks, a bench, the geometry of wire.",
        "On the desk, a glass sphere holds a suspended bubble",
        "that has not moved since nineteen-seventy-nine.",
      ],
      [
        "I stack the unanswered letters under its cool weight",
        "so the draft from the sash window cannot scatter them.",
        "All afternoon, the kettle rehearses a single note",
        "and decides, each time, not to sing.",
      ],
      [
        "How little it takes to keep a room from drifting:",
        "one lamp, one chair facing the white yard,",
        "and the quiet discipline of letting things",
        "stay exactly where they fell.",
      ],
    ],
    annotations: {
      "0-2": "A companion piece to 'Cartography of Rain on Obsidian', written in Reykjavik.",
    },
  },
];

export function toRoman(num) {
  const map = [
    [100, "C"],
    [90, "XC"],
    [50, "L"],
    [40, "XL"],
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
  ];
  let n = num;
  let out = "";
  for (const [val, sym] of map) {
    while (n >= val) {
      out += sym;
      n -= val;
    }
  }
  return out;
}

function hashString(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) - h + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function splitLinesToStanzas(lines) {
  if (!Array.isArray(lines) || lines.length === 0) return [["(No lines available)"]];
  const stanzas = [];
  let current = [];
  for (const line of lines) {
    if (String(line).trim() === "") {
      if (current.length > 0) {
        stanzas.push(current);
        current = [];
      }
    } else {
      current.push(String(line));
    }
  }
  if (current.length > 0) stanzas.push(current);

  if (stanzas.length === 1 && stanzas[0].length > 8) {
    const flat = stanzas[0];
    const grouped = [];
    for (let i = 0; i < flat.length; i += 4) {
      grouped.push(flat.slice(i, i + 4));
    }
    return grouped;
  }
  return stanzas;
}

export function normalizePoetryDbPoem(raw) {
  const title = raw.title || "Untitled";
  const author = raw.author || "Unknown Voice";
  const slug = `${author}-${title}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  const theme = CURATED_MOODS[hashString(title + author) % CURATED_MOODS.length];
  const lineCount = Number(raw.linecount) || (Array.isArray(raw.lines) ? raw.lines.length : 12);
  const mins = Math.max(1, Math.round(lineCount / 16));

  return {
    id: slug,
    title,
    author,
    authorBio: `${author} is featured in the PoetryDB literary archive.`,
    year: "Archive",
    readTime: `${mins} min read`,
    mood: theme.mood,
    moodPalette: theme.moodPalette,
    stanzas: splitLinesToStanzas(raw.lines),
    annotations: {},
  };
}

export async function fetchApiJson(path) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(`${API_BASE}${path}`, { signal: controller.signal });
    if (!res.ok) return null;
    const data = await res.json();
    if (data && data.status && Number(data.status) >= 400) return null;
    return data;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

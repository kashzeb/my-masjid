import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Everything the Umrah guide remembers between app launches: which rites are
// done, checklist ticks, the Tawaf/Sa'i counters and the Arabic text size.
// Purely on-device - nothing here touches Firebase.

const STORAGE_KEY = 'my-masjid:umrah-v1';

export const ARABIC_SIZES = [24, 28, 34] as const;

interface PersistedUmrah {
  completedRites: number[];
  checked: Record<string, boolean>;
  tawafCount: number;
  saiCount: number;
  arabicSizeIndex: number;
}

interface UmrahState extends PersistedUmrah {
  hydrated: boolean;
  toggleRite: (rite: number) => void;
  toggleCheck: (key: string) => void;
  setCount: (kind: 'tawaf' | 'sai', value: number) => void;
  cycleArabicSize: () => void;
  resetJourney: () => void;
}

const DEFAULTS: PersistedUmrah = {
  completedRites: [],
  checked: {},
  tawafCount: 0,
  saiCount: 0,
  arabicSizeIndex: 1,
};

function persist(state: PersistedUmrah) {
  const { completedRites, checked, tawafCount, saiCount, arabicSizeIndex } = state;
  AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ completedRites, checked, tawafCount, saiCount, arabicSizeIndex })).catch(
    (err) => console.warn('[umrah] failed to save:', err)
  );
}

export const useUmrahStore = create<UmrahState>((set, get) => {
  (async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      set({ ...(raw ? { ...DEFAULTS, ...JSON.parse(raw) } : DEFAULTS), hydrated: true });
    } catch {
      set({ hydrated: true });
    }
  })();

  const update = (partial: Partial<PersistedUmrah>) => {
    set(partial);
    persist(get());
  };

  return {
    ...DEFAULTS,
    hydrated: false,

    toggleRite: (rite) => {
      const done = get().completedRites;
      update({ completedRites: done.includes(rite) ? done.filter((r) => r !== rite) : [...done, rite].sort() });
    },

    toggleCheck: (key) => update({ checked: { ...get().checked, [key]: !get().checked[key] } }),

    setCount: (kind, value) => update(kind === 'tawaf' ? { tawafCount: value } : { saiCount: value }),

    cycleArabicSize: () => update({ arabicSizeIndex: (get().arabicSizeIndex + 1) % ARABIC_SIZES.length }),

    // Clears progress and counters for a new Umrah; packing ticks are kept.
    resetJourney: () => {
      const checked = Object.fromEntries(Object.entries(get().checked).filter(([key]) => key.startsWith('pack-')));
      update({ completedRites: [], tawafCount: 0, saiCount: 0, checked });
    },
  };
});

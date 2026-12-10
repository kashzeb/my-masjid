import { View, StyleSheet, Pressable } from 'react-native';
import Text from '@/components/Text';
import Icon from '@/components/Icon';
import { theme } from '@/constants/theme';
import { useUmrahStore, ARABIC_SIZES } from '@/store/umrahStore';
import { tapHaptic } from '@/utils/haptics';
import { DUAS } from '../content/duas';
import type { DuaId } from '../content/types';

interface DuaCardProps {
  id: DuaId;
  /** Darker, more prominent card for the counters screen. */
  compact?: boolean;
}

// A du'a laid out for reading aloud in the Haram: large Amiri Arabic (size
// adjustable with the "Aa" button, remembered app-wide), transliteration,
// meaning, and source.
export default function DuaCard({ id, compact }: DuaCardProps) {
  const dua = DUAS[id];
  const sizeIndex = useUmrahStore((s) => s.arabicSizeIndex);
  const cycleArabicSize = useUmrahStore((s) => s.cycleArabicSize);
  const arabicSize = ARABIC_SIZES[sizeIndex] - (compact ? 4 : 0);

  return (
    <View style={[styles.card, theme.shadow.sm]}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Icon name="hands-pray" size={16} color={theme.colors.accentGold} />
          <Text style={styles.title}>{dua.title.toUpperCase()}</Text>
        </View>
        <Pressable
          onPress={() => {
            tapHaptic();
            cycleArabicSize();
          }}
          hitSlop={10}
          style={styles.sizeButton}
          accessibilityLabel="Change Arabic text size"
        >
          <Icon name="format-size" size={17} color={theme.colors.textSecondary} />
        </Pressable>
      </View>

      <Text style={[styles.arabic, { fontSize: arabicSize, lineHeight: arabicSize * 1.85 }]}>{dua.arabic}</Text>

      <Text style={styles.transliteration}>{dua.transliteration}</Text>
      <Text style={styles.translation}>{dua.translation}</Text>

      {('note' in dua && dua.note) || ('source' in dua && dua.source) ? (
        <View style={styles.footer}>
          {'note' in dua && dua.note ? <Text style={styles.note}>{dua.note}</Text> : null}
          {'source' in dua && dua.source ? <Text style={styles.source}>{dua.source}</Text> : null}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderTopWidth: 3,
    borderTopColor: theme.colors.goldBright,
    padding: theme.spacing.md,
    marginVertical: theme.spacing.sm,
  },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1 },
  title: { fontSize: 11, fontWeight: '800', color: theme.colors.accentGold, letterSpacing: 0.8, flexShrink: 1 },
  sizeButton: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: theme.colors.surfaceSunken,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arabic: {
    fontFamily: theme.font.arabic,
    color: theme.colors.textPrimary,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginVertical: 6,
  },
  transliteration: {
    fontSize: theme.typography.body,
    fontWeight: '600',
    fontStyle: 'italic',
    color: theme.colors.prayerSubtleText,
    lineHeight: 23,
    marginTop: 4,
  },
  translation: { fontSize: theme.typography.body, color: theme.colors.textSecondary, lineHeight: 23, marginTop: 8 },
  footer: { marginTop: 10, paddingTop: 10, borderTopWidth: 1, borderTopColor: theme.colors.border, gap: 4 },
  note: { fontSize: theme.typography.label, color: theme.colors.textPrimary, lineHeight: 19 },
  source: { fontSize: theme.typography.caption, color: theme.colors.textTertiary, fontWeight: '600' },
});

import { View, StyleSheet, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Text from '@/components/Text';
import Icon, { type IconName } from '@/components/Icon';
import PressableScale from '@/components/PressableScale';
import { theme } from '@/constants/theme';
import { useUmrahStore } from '@/store/umrahStore';
import { tapHaptic } from '@/utils/haptics';
import DuaCard from './DuaCard';
import MatafDiagram from './MatafDiagram';
import type { Block } from '../content/types';
import type { UmrahStackParamList } from '../UmrahNavigator';

const CALLOUT: Record<'tip' | 'note' | 'warning', { icon: IconName; color: string; bg: string; label: string }> = {
  tip: { icon: 'lightbulb-on-outline', color: theme.colors.prayer, bg: theme.colors.prayerSubtle, label: 'Tip' },
  note: { icon: 'information-outline', color: theme.colors.accentGold, bg: theme.colors.goldSubtle, label: 'Note' },
  warning: { icon: 'alert-circle-outline', color: theme.colors.danger, bg: theme.colors.dangerSubtle, label: 'Important' },
};

function Checklist({ id, title, items }: { id: string; title?: string; items: string[] }) {
  const checked = useUmrahStore((s) => s.checked);
  const toggleCheck = useUmrahStore((s) => s.toggleCheck);
  const doneCount = items.filter((_, i) => checked[`${id}:${i}`]).length;

  return (
    <View style={[styles.checklist, theme.shadow.sm]}>
      {title && (
        <View style={styles.checklistHeader}>
          <Text style={styles.checklistTitle}>{title}</Text>
          <Text style={[styles.checklistCount, doneCount === items.length && styles.checklistCountDone]}>
            {doneCount}/{items.length}
          </Text>
        </View>
      )}
      {items.map((item, i) => {
        const key = `${id}:${i}`;
        const isChecked = !!checked[key];
        return (
          <Pressable
            key={key}
            style={styles.checkRow}
            onPress={() => {
              tapHaptic();
              toggleCheck(key);
            }}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: isChecked }}
          >
            <Icon
              name={isChecked ? 'checkbox-marked-circle' : 'checkbox-blank-circle-outline'}
              size={24}
              color={isChecked ? theme.colors.prayer : theme.colors.borderStrong}
            />
            <Text style={[styles.checkText, isChecked && styles.checkTextDone]}>{item}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function TrackerLauncher({ kind }: { kind: 'tawaf' | 'sai' }) {
  const navigation = useNavigation<NativeStackNavigationProp<UmrahStackParamList>>();
  const count = useUmrahStore((s) => (kind === 'tawaf' ? s.tawafCount : s.saiCount));
  const label = kind === 'tawaf' ? 'Tawaf counter' : "Sa'i counter";
  const unit = kind === 'tawaf' ? 'rounds' : 'laps';

  return (
    <PressableScale style={[styles.tracker, theme.shadow.md]} onPress={() => navigation.navigate('UmrahTracker', { kind })}>
      <View style={styles.trackerIcon}>
        <Icon name="counter" size={24} color="#FFFFFF" />
      </View>
      <View style={styles.trackerText}>
        <Text style={styles.trackerTitle}>{label}</Text>
        <Text style={styles.trackerSub}>
          {count === 0 ? `Tap to count your 7 ${unit}` : count >= 7 ? `All 7 ${unit} complete` : `${count} of 7 ${unit} done`}
        </Text>
      </View>
      <Icon name="chevron-right" size={24} color="#FFFFFF" />
    </PressableScale>
  );
}

export default function GuideBlock({ block }: { block: Block }) {
  switch (block.type) {
    case 'p':
      return <Text style={styles.paragraph}>{block.text}</Text>;
    case 'h':
      return <Text style={styles.heading}>{block.text}</Text>;
    case 'bullets':
      return (
        <View style={styles.list}>
          {block.items.map((item, i) => (
            <View key={i} style={styles.bulletRow}>
              <View style={styles.bulletDot} />
              <Text style={styles.listText}>{item}</Text>
            </View>
          ))}
        </View>
      );
    case 'steps':
      return (
        <View style={styles.list}>
          {block.items.map((item, i) => (
            <View key={i} style={styles.stepRow}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{i + 1}</Text>
              </View>
              <Text style={styles.listText}>{item}</Text>
            </View>
          ))}
        </View>
      );
    case 'dua':
      return <DuaCard id={block.id} />;
    case 'callout': {
      const tone = CALLOUT[block.tone];
      return (
        <View style={[styles.callout, { backgroundColor: tone.bg }]}>
          <View style={styles.calloutHeader}>
            <Icon name={tone.icon} size={18} color={tone.color} />
            <Text style={[styles.calloutTitle, { color: tone.color }]}>{block.title ?? tone.label}</Text>
          </View>
          <Text style={styles.calloutText}>{block.text}</Text>
        </View>
      );
    }
    case 'table':
      return (
        <View style={[styles.table, theme.shadow.sm]}>
          {block.rows.map((row, i) => (
            <View key={i} style={[styles.tableRow, i > 0 && styles.tableDivider]}>
              <Text style={styles.tableLabel}>{row.label}</Text>
              <Text style={styles.tableValue}>{row.value}</Text>
            </View>
          ))}
        </View>
      );
    case 'compare':
      return (
        <View style={[styles.table, theme.shadow.sm]}>
          <View style={styles.compareHeader}>
            <View style={styles.compareLabelCell} />
            {block.headers.map((h) => (
              <Text key={h} style={styles.compareHeaderText}>
                {h}
              </Text>
            ))}
          </View>
          {block.rows.map((row, i) => (
            <View key={i} style={[styles.compareRow, styles.tableDivider]}>
              <Text style={[styles.tableLabel, styles.compareLabelCell]}>{row.label}</Text>
              <Text style={styles.compareCell}>{row.a}</Text>
              <Text style={styles.compareCell}>{row.b}</Text>
            </View>
          ))}
        </View>
      );
    case 'checklist':
      return <Checklist id={block.id} title={block.title} items={block.items} />;
    case 'tracker':
      return <TrackerLauncher kind={block.kind} />;
    case 'mataf':
      return <MatafDiagram />;
  }
}

const styles = StyleSheet.create({
  paragraph: { fontSize: theme.typography.bodyLg, color: theme.colors.textPrimary, lineHeight: 26, marginVertical: 6 },
  heading: {
    fontSize: theme.typography.title,
    fontWeight: '800',
    color: theme.colors.textPrimary,
    letterSpacing: -0.3,
    marginTop: theme.spacing.xl,
    marginBottom: theme.spacing.sm,
  },
  list: { marginVertical: 6, gap: 12 },
  bulletRow: { flexDirection: 'row', gap: 12 },
  bulletDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: theme.colors.prayer, marginTop: 9 },
  stepRow: { flexDirection: 'row', gap: 12 },
  stepNumber: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: theme.colors.prayerSubtle,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  stepNumberText: { fontSize: theme.typography.label, fontWeight: '800', color: theme.colors.prayerSubtleText },
  listText: { flex: 1, fontSize: theme.typography.body, color: theme.colors.textPrimary, lineHeight: 24 },
  callout: { borderRadius: theme.radius.card, padding: theme.spacing.md, marginVertical: theme.spacing.sm },
  calloutHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  calloutTitle: { fontSize: theme.typography.body, fontWeight: '800' },
  calloutText: { fontSize: theme.typography.body, color: theme.colors.textPrimary, lineHeight: 23 },
  table: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingHorizontal: theme.spacing.md,
    marginVertical: theme.spacing.sm,
  },
  tableRow: { paddingVertical: 12 },
  tableDivider: { borderTopWidth: 1, borderTopColor: theme.colors.border },
  tableLabel: { fontSize: theme.typography.body, fontWeight: '800', color: theme.colors.textPrimary, marginBottom: 3 },
  tableValue: { fontSize: theme.typography.body, color: theme.colors.textSecondary, lineHeight: 22 },
  compareHeader: { flexDirection: 'row', paddingVertical: 10, gap: 10 },
  compareHeaderText: { flex: 1, fontSize: theme.typography.label, fontWeight: '800', color: theme.colors.prayer },
  compareRow: { flexDirection: 'row', paddingVertical: 12, gap: 10 },
  compareLabelCell: { width: 70 },
  compareCell: { flex: 1, fontSize: theme.typography.label, color: theme.colors.textSecondary, lineHeight: 19 },
  checklist: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 6,
    marginVertical: theme.spacing.sm,
  },
  checklistHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 8 },
  checklistTitle: { fontSize: theme.typography.bodyLg, fontWeight: '800', color: theme.colors.textPrimary },
  checklistCount: { fontSize: theme.typography.label, fontWeight: '700', color: theme.colors.textTertiary },
  checklistCountDone: { color: theme.colors.prayer },
  checkRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, paddingVertical: 10 },
  checkText: { flex: 1, fontSize: theme.typography.body, color: theme.colors.textPrimary, lineHeight: 23 },
  checkTextDone: { color: theme.colors.textTertiary, textDecorationLine: 'line-through' },
  tracker: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: theme.colors.prayerDark,
    borderRadius: theme.radius.card,
    padding: theme.spacing.md,
    marginVertical: theme.spacing.md,
  },
  trackerIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  trackerText: { flex: 1 },
  trackerTitle: { fontSize: theme.typography.bodyLg, fontWeight: '800', color: '#FFFFFF' },
  trackerSub: { fontSize: theme.typography.label, color: theme.colors.prayerOnDark, marginTop: 2, fontWeight: '600' },
});

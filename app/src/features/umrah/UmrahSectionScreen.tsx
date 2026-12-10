import { useLayoutEffect } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Text from '@/components/Text';
import Icon from '@/components/Icon';
import PressableScale from '@/components/PressableScale';
import ScreenContainer from '@/components/ScreenContainer';
import FadeIn from '@/components/FadeIn';
import { theme } from '@/constants/theme';
import { useUmrahStore } from '@/store/umrahStore';
import { showToast } from '@/store/toastStore';
import { successHaptic, tapHaptic } from '@/utils/haptics';
import GuideBlock from './components/GuideBlocks';
import { getSection, getNextSection } from './content/sections';
import type { UmrahStackParamList } from './UmrahNavigator';

type Props = NativeStackScreenProps<UmrahStackParamList, 'UmrahSection'>;

export default function UmrahSectionScreen({ route, navigation }: Props) {
  const section = getSection(route.params.sectionId);
  const next = section ? getNextSection(section.id) : undefined;
  const { completedRites, toggleRite } = useUmrahStore();

  useLayoutEffect(() => {
    navigation.setOptions({ title: section?.rite ? `Step ${section.rite} of 5` : section?.title ?? '' });
  }, [navigation, section]);

  if (!section) return null;
  const done = section.rite !== undefined && completedRites.includes(section.rite);

  return (
    <ScreenContainer edgesTop={false}>
      <ScrollView contentContainerStyle={styles.content}>
        <FadeIn>
          <View style={styles.titleRow}>
            <View style={styles.titleIcon}>
              <Icon name={section.icon} size={26} color={theme.colors.prayerOnDark} />
            </View>
            <View style={styles.titleText}>
              {section.rite && <Text style={styles.eyebrow}>STEP {section.rite} OF 5</Text>}
              <Text style={styles.title}>{section.title}</Text>
            </View>
          </View>
          <Text style={styles.subtitle}>{section.subtitle}</Text>
        </FadeIn>

        <FadeIn delay={80}>
          {section.blocks.map((block, i) => (
            <GuideBlock key={i} block={block} />
          ))}
        </FadeIn>

        {section.rite !== undefined && (
          <PressableScale
            haptic={false}
            style={[styles.doneButton, done && styles.doneButtonActive]}
            onPress={() => {
              if (done) {
                tapHaptic();
              } else {
                successHaptic();
                showToast(`${section.title} marked as done`, 'success');
              }
              toggleRite(section.rite!);
            }}
          >
            <Icon name={done ? 'check-circle' : 'checkbox-blank-circle-outline'} size={22} color={done ? '#FFFFFF' : theme.colors.prayer} />
            <Text style={[styles.doneText, done && styles.doneTextActive]}>
              {done ? `Step ${section.rite} done` : `Mark step ${section.rite} as done`}
            </Text>
          </PressableScale>
        )}

        {next && (
          <PressableScale style={[styles.nextCard, theme.shadow.sm]} onPress={() => navigation.push('UmrahSection', { sectionId: next.id })}>
            <View style={styles.titleText}>
              <Text style={styles.nextLabel}>NEXT</Text>
              <Text style={styles.nextTitle}>{next.rite ? `Step ${next.rite}: ${next.title}` : next.title}</Text>
            </View>
            <Icon name="arrow-right" size={22} color={theme.colors.prayer} />
          </PressableScale>
        )}
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing.md, paddingBottom: theme.spacing.xxl * 2 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: theme.spacing.sm },
  titleIcon: { width: 54, height: 54, borderRadius: 17, backgroundColor: theme.colors.prayerDark, alignItems: 'center', justifyContent: 'center' },
  titleText: { flex: 1 },
  eyebrow: { fontSize: 11, fontWeight: '800', color: theme.colors.accentGold, letterSpacing: 1.2 },
  title: { fontSize: 26, fontWeight: '800', color: theme.colors.textPrimary, letterSpacing: -0.5 },
  subtitle: { fontSize: theme.typography.body, color: theme.colors.textSecondary, marginTop: 10, marginBottom: theme.spacing.sm },
  doneButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    borderWidth: 2,
    borderColor: theme.colors.prayer,
    borderRadius: theme.radius.pill,
    paddingVertical: 14,
    marginTop: theme.spacing.xl,
  },
  doneButtonActive: { backgroundColor: theme.colors.prayer },
  doneText: { fontSize: theme.typography.bodyLg, fontWeight: '800', color: theme.colors.prayer },
  doneTextActive: { color: '#FFFFFF' },
  nextCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.md,
    marginTop: theme.spacing.md,
  },
  nextLabel: { fontSize: 11, fontWeight: '800', color: theme.colors.textTertiary, letterSpacing: 1 },
  nextTitle: { fontSize: theme.typography.bodyLg, fontWeight: '800', color: theme.colors.textPrimary, marginTop: 2 },
});

import { useState } from 'react';
import { View, ScrollView, StyleSheet, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Text from '@/components/Text';
import Icon, { type IconName } from '@/components/Icon';
import PressableScale from '@/components/PressableScale';
import ScreenContainer from '@/components/ScreenContainer';
import FadeIn from '@/components/FadeIn';
import Dialog from '@/components/Dialog';
import { theme } from '@/constants/theme';
import { useUmrahStore } from '@/store/umrahStore';
import { showToast } from '@/store/toastStore';
import { tapHaptic, successHaptic } from '@/utils/haptics';
import { SECTIONS, SECTION_GROUPS, RITES } from './content/sections';
import { DUAS } from './content/duas';
import type { UmrahStackParamList } from './UmrahNavigator';

type Props = NativeStackScreenProps<UmrahStackParamList, 'UmrahHome'>;

function ToolTile({ icon, title, sub, onPress }: { icon: IconName; title: string; sub: string; onPress: () => void }) {
  return (
    <PressableScale style={[styles.tool, theme.shadow.sm]} onPress={onPress}>
      <View style={styles.toolIcon}>
        <Icon name={icon} size={22} color={theme.colors.prayer} />
      </View>
      <Text style={styles.toolTitle}>{title}</Text>
      <Text style={styles.toolSub}>{sub}</Text>
    </PressableScale>
  );
}

export default function UmrahHomeScreen({ navigation }: Props) {
  const { completedRites, tawafCount, saiCount, toggleRite, resetJourney } = useUmrahStore();
  const [confirmReset, setConfirmReset] = useState(false);

  const doneCount = completedRites.length;
  const nextRite = RITES.find((r) => !completedRites.includes(r.rite!));
  const allDone = doneCount === RITES.length;

  const openSection = (sectionId: string) => navigation.navigate('UmrahSection', { sectionId });

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <FadeIn>
          <Text style={styles.heading}>Umrah Guide</Text>
          <Text style={styles.subheading}>Labbayk Allāhumma 'umrah</Text>
        </FadeIn>

        <FadeIn delay={60}>
          <LinearGradient
            colors={[theme.colors.prayer, theme.colors.prayerDark, theme.colors.prayerDeep]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.hero, theme.shadow.md]}
          >
            <View style={styles.heroTop}>
              <View style={styles.heroIcon}>
                <FontAwesome5 name="kaaba" size={24} color={theme.colors.goldBright} />
              </View>
              <View style={styles.heroText}>
                <Text style={styles.heroEyebrow}>YOUR UMRAH</Text>
                <Text style={styles.heroTitle}>
                  {allDone ? 'Umrah complete' : doneCount === 0 ? 'Ready to begin' : `${doneCount} of 5 rites done`}
                </Text>
              </View>
            </View>

            <View style={styles.progressRow}>
              {RITES.map((rite) => (
                <View
                  key={rite.id}
                  style={[styles.progressSegment, completedRites.includes(rite.rite!) && styles.progressSegmentDone]}
                />
              ))}
            </View>

            {allDone ? (
              <Text style={styles.heroDone}>Taqabbal Allāhu minnā wa minkum. May Allah accept it from us and from you.</Text>
            ) : (
              nextRite && (
                <PressableScale style={styles.heroButton} onPress={() => openSection(nextRite.id)}>
                  <Text style={styles.heroButtonText}>
                    {doneCount === 0 ? 'Start' : 'Continue'}: Step {nextRite.rite} · {nextRite.title}
                  </Text>
                  <Icon name="arrow-right" size={18} color={theme.colors.prayerDeep} />
                </PressableScale>
              )
            )}
          </LinearGradient>
        </FadeIn>

        <FadeIn delay={120}>
          <View style={styles.tools}>
            <ToolTile
              icon="counter"
              title="Tawaf"
              sub={tawafCount ? `${tawafCount}/7 rounds` : 'Round counter'}
              onPress={() => navigation.navigate('UmrahTracker', { kind: 'tawaf' })}
            />
            <ToolTile
              icon="map-marker-path"
              title="Sa'i"
              sub={saiCount ? `${saiCount}/7 laps` : 'Lap counter'}
              onPress={() => navigation.navigate('UmrahTracker', { kind: 'sai' })}
            />
            <ToolTile icon="hands-pray" title="Du'as" sub={`All ${Object.keys(DUAS).length} du'as`} onPress={() => navigation.navigate('UmrahDuas')} />
          </View>
        </FadeIn>

        <FadeIn delay={160}>
          <Text style={styles.sectionLabel}>THE FIVE STEPS</Text>
          <View style={[styles.card, theme.shadow.sm]}>
            {RITES.map((rite, index) => {
              const done = completedRites.includes(rite.rite!);
              return (
                <View key={rite.id} style={[styles.riteRow, index > 0 && styles.divider]}>
                  <Pressable
                    hitSlop={8}
                    onPress={() => {
                      done ? tapHaptic() : successHaptic();
                      toggleRite(rite.rite!);
                    }}
                    style={[styles.riteCheck, done && styles.riteCheckDone]}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: done }}
                    accessibilityLabel={`Mark ${rite.title} as done`}
                  >
                    {done ? <Icon name="check-bold" size={16} color="#FFFFFF" /> : <Text style={styles.riteNumber}>{rite.rite}</Text>}
                  </Pressable>
                  <Pressable style={styles.riteTextWrap} onPress={() => openSection(rite.id)}>
                    <View style={styles.riteText}>
                      <Text style={[styles.riteTitle, done && styles.riteTitleDone]}>{rite.title}</Text>
                      <Text style={styles.riteSub}>{rite.subtitle}</Text>
                    </View>
                    <Icon name="chevron-right" size={22} color={theme.colors.textTertiary} />
                  </Pressable>
                </View>
              );
            })}
          </View>
        </FadeIn>

        {SECTION_GROUPS.map((group, gi) => (
          <FadeIn key={group.id} delay={200 + gi * 40}>
            <Text style={styles.sectionLabel}>{group.title.toUpperCase()}</Text>
            <View style={[styles.card, theme.shadow.sm]}>
              {SECTIONS.filter((s) => s.group === group.id).map((section, index) => (
                <Pressable key={section.id} style={[styles.chapterRow, index > 0 && styles.divider]} onPress={() => openSection(section.id)}>
                  <View style={styles.chapterIcon}>
                    <Icon name={section.icon} size={20} color={theme.colors.prayer} />
                  </View>
                  <View style={styles.riteText}>
                    <Text style={styles.chapterTitle}>{section.title}</Text>
                    <Text style={styles.riteSub}>{section.subtitle}</Text>
                  </View>
                  <Icon name="chevron-right" size={22} color={theme.colors.textTertiary} />
                </Pressable>
              ))}
              {group.id === 'reference' && (
                <Pressable style={[styles.chapterRow, styles.divider]} onPress={() => navigation.navigate('UmrahDuas')}>
                  <View style={[styles.chapterIcon, { backgroundColor: theme.colors.goldSubtle }]}>
                    <Icon name="hands-pray" size={20} color={theme.colors.accentGold} />
                  </View>
                  <View style={styles.riteText}>
                    <Text style={styles.chapterTitle}>Collection of Du'as</Text>
                    <Text style={styles.riteSub}>Every du'a in this guide, in one place</Text>
                  </View>
                  <Icon name="chevron-right" size={22} color={theme.colors.textTertiary} />
                </Pressable>
              )}
            </View>
          </FadeIn>
        ))}

        <Text style={styles.disclaimer}>
          Based on "A Complete Guide to Umrah". This guide is for general education. For rulings on your particular situation,
          consult a qualified scholar.
        </Text>

        {(doneCount > 0 || tawafCount > 0 || saiCount > 0) && (
          <Pressable style={styles.resetButton} onPress={() => setConfirmReset(true)}>
            <Icon name="restart" size={18} color={theme.colors.textSecondary} />
            <Text style={styles.resetText}>Start a new Umrah</Text>
          </Pressable>
        )}
      </ScrollView>

      <Dialog
        visible={confirmReset}
        title="Start a new Umrah?"
        message="This clears your step progress and the Tawaf and Sa'i counters. Your packing checklist is kept."
        buttons={[
          { label: 'Cancel', onPress: () => setConfirmReset(false), variant: 'secondary' },
          {
            label: 'Start over',
            variant: 'primary',
            onPress: () => {
              setConfirmReset(false);
              resetJourney();
              showToast('Progress cleared', 'default');
            },
          },
        ]}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing.md, paddingBottom: theme.spacing.xxl },
  heading: { fontSize: theme.typography.heading, fontWeight: '800', color: theme.colors.textPrimary, letterSpacing: -0.5, paddingHorizontal: 4, paddingTop: theme.spacing.md },
  subheading: { fontSize: theme.typography.body, color: theme.colors.accentGold, fontWeight: '700', paddingHorizontal: 4, marginTop: 2, marginBottom: theme.spacing.lg },
  hero: { borderRadius: theme.radius.heroCard, padding: 20 },
  heroTop: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  heroIcon: { width: 52, height: 52, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center' },
  heroText: { flex: 1 },
  heroEyebrow: { fontSize: 11, fontWeight: '800', color: theme.colors.prayerOnDark, letterSpacing: 1.2 },
  heroTitle: { fontSize: 24, fontWeight: '800', color: '#FFFFFF', letterSpacing: -0.4, marginTop: 2 },
  progressRow: { flexDirection: 'row', gap: 6, marginTop: 18, marginBottom: 16 },
  progressSegment: { flex: 1, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.18)' },
  progressSegmentDone: { backgroundColor: theme.colors.goldBright },
  heroButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: theme.radius.pill,
    paddingVertical: 13,
    paddingHorizontal: 18,
  },
  heroButtonText: { fontSize: theme.typography.body, fontWeight: '800', color: theme.colors.prayerDeep, flexShrink: 1 },
  heroDone: { fontSize: theme.typography.body, color: '#E5F5EA', lineHeight: 22, fontWeight: '600' },
  tools: { flexDirection: 'row', gap: 10, marginTop: theme.spacing.md },
  tool: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: 14,
  },
  toolIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: theme.colors.prayerSubtle, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  toolTitle: { fontSize: theme.typography.body, fontWeight: '800', color: theme.colors.textPrimary },
  toolSub: { fontSize: theme.typography.caption, color: theme.colors.textSecondary, marginTop: 2, fontWeight: '500' },
  sectionLabel: { fontSize: 11, fontWeight: '700', letterSpacing: 1, color: theme.colors.textTertiary, marginTop: theme.spacing.xl, marginBottom: theme.spacing.sm, paddingHorizontal: 4 },
  card: { backgroundColor: theme.colors.surface, borderRadius: theme.radius.card, borderWidth: 1, borderColor: theme.colors.border, paddingHorizontal: theme.spacing.md },
  divider: { borderTopWidth: 1, borderTopColor: theme.colors.border },
  riteRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, gap: 12 },
  riteCheck: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    borderColor: theme.colors.prayerBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  riteCheckDone: { backgroundColor: theme.colors.prayer, borderColor: theme.colors.prayer },
  riteNumber: { fontSize: theme.typography.body, fontWeight: '800', color: theme.colors.prayer },
  riteTextWrap: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  riteText: { flex: 1 },
  riteTitle: { fontSize: theme.typography.bodyLg, fontWeight: '700', color: theme.colors.textPrimary },
  riteTitleDone: { color: theme.colors.textTertiary },
  riteSub: { fontSize: theme.typography.caption, color: theme.colors.textSecondary, marginTop: 1 },
  chapterRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, gap: 12 },
  chapterIcon: { width: 38, height: 38, borderRadius: 12, backgroundColor: theme.colors.prayerSubtle, alignItems: 'center', justifyContent: 'center' },
  chapterTitle: { fontSize: theme.typography.body, fontWeight: '700', color: theme.colors.textPrimary },
  disclaimer: { fontSize: theme.typography.caption, color: theme.colors.textTertiary, textAlign: 'center', lineHeight: 18, marginTop: theme.spacing.xl, paddingHorizontal: theme.spacing.md },
  resetButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: theme.spacing.lg, paddingVertical: 10 },
  resetText: { fontSize: theme.typography.label, fontWeight: '700', color: theme.colors.textSecondary },
});

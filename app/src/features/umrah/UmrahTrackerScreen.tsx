import { useLayoutEffect, useState, useRef, useEffect } from 'react';
import { View, ScrollView, StyleSheet, Pressable, Animated } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Text from '@/components/Text';
import Icon from '@/components/Icon';
import PressableScale from '@/components/PressableScale';
import ScreenContainer from '@/components/ScreenContainer';
import Dialog from '@/components/Dialog';
import { theme } from '@/constants/theme';
import { useUmrahStore } from '@/store/umrahStore';
import { showToast } from '@/store/toastStore';
import { successHaptic, tapHaptic, milestoneHaptic, errorHaptic } from '@/utils/haptics';
import DuaCard from './components/DuaCard';
import MatafDiagram from './components/MatafDiagram';
import type { DuaId } from './content/types';
import type { UmrahStackParamList } from './UmrahNavigator';

type Props = NativeStackScreenProps<UmrahStackParamList, 'UmrahTracker'>;

const TOTAL = 7;
const RING = 220;
const STROKE = 16;
const RADIUS = (RING - STROKE) / 2;
const CIRC = 2 * Math.PI * RADIUS;
const GAP = STROKE + 8; // arc gap between segments (round caps eat STROKE of it)
const SEGMENT = CIRC / TOTAL - GAP;
// A real round or lap takes minutes, so a second tap this soon is almost
// certainly a bump in the crowd - ignore it rather than over-count.
const DOUBLE_TAP_GUARD_MS = 2000;

/** What to show for the round/lap you are about to walk. */
function describe(kind: 'tawaf' | 'sai', count: number): { headline: string; detail: string } {
  if (count >= TOTAL) {
    return kind === 'tawaf'
      ? { headline: 'Tawaf complete', detail: "Men: cover the right shoulder. Next, pray two rak'ahs and drink Zamzam." }
      : { headline: "Sa'i complete", detail: 'You finished at Marwah. Next, shave or trim your hair.' };
  }
  const current = count + 1;
  if (kind === 'tawaf') {
    return {
      headline: `Round ${current}`,
      detail:
        current <= 3
          ? 'Raml (men): walk briskly with short steps, if the crowd allows. Start at the Black Stone line.'
          : "Walk normally. Make any du'a or dhikr, in any language.",
    };
  }
  const toMarwah = current % 2 === 1;
  return {
    headline: `Lap ${current}: ${toMarwah ? 'Safa → Marwah' : 'Marwah → Safa'}`,
    detail: `Face the Ka'bah on ${toMarwah ? 'Safa' : 'Marwah'}: takbir, dhikr and du'a ×3. Men jog between the green lights.`,
  };
}

/**
 * Keeps the screen on while the counter is open, so it doesn't lock mid-Tawaf.
 * Loaded lazily and guarded: an older build without the native module simply
 * skips it instead of crashing.
 */
function useKeepScreenOn() {
  useEffect(() => {
    let keepAwake: typeof import('expo-keep-awake') | null = null;
    try {
      keepAwake = require('expo-keep-awake');
      keepAwake?.activateKeepAwakeAsync('umrah-counter').catch(() => {});
    } catch {
      keepAwake = null;
    }
    return () => {
      keepAwake?.deactivateKeepAwake('umrah-counter').catch(() => {});
    };
  }, []);
}

export default function UmrahTrackerScreen({ route, navigation }: Props) {
  const { kind } = route.params;
  const count = useUmrahStore((s) => (kind === 'tawaf' ? s.tawafCount : s.saiCount));
  const setCount = useUmrahStore((s) => s.setCount);
  const completedRites = useUmrahStore((s) => s.completedRites);
  const toggleRite = useUmrahStore((s) => s.toggleRite);
  const [confirmReset, setConfirmReset] = useState(false);
  const bump = useRef(new Animated.Value(1)).current;
  const lastTap = useRef(0);

  useKeepScreenOn();

  const rite = kind === 'tawaf' ? 2 : 4;
  const done = count >= TOTAL;
  const unit = kind === 'tawaf' ? 'round' : 'lap';
  const Unit = kind === 'tawaf' ? 'Round' : 'Lap';
  const { headline, detail } = describe(kind, count);

  useLayoutEffect(() => {
    navigation.setOptions({ title: kind === 'tawaf' ? 'Tawaf counter' : "Sa'i counter" });
  }, [navigation, kind]);

  // A small "pop" of the number each time it changes.
  useEffect(() => {
    bump.setValue(0.85);
    Animated.spring(bump, { toValue: 1, useNativeDriver: true, speed: 14, bounciness: 14 }).start();
  }, [count, bump]);

  const increment = () => {
    if (done) return;
    const now = Date.now();
    if (now - lastTap.current < DOUBLE_TAP_GUARD_MS) {
      errorHaptic();
      showToast('Ignored a quick second tap. Use Undo if needed.', 'default');
      return;
    }
    lastTap.current = now;

    const nextCount = count + 1;
    setCount(kind, nextCount);
    // Feelable milestones: end of Raml (Tawaf round 3) and the final round/lap.
    if (nextCount === TOTAL || (kind === 'tawaf' && nextCount === 3)) milestoneHaptic();
    else successHaptic();
    if (nextCount === TOTAL && !completedRites.includes(rite)) toggleRite(rite);
  };

  const duas: DuaId[] =
    kind === 'tawaf'
      ? ['blackStone', 'rabbanaAtina', 'glorification']
      : count === 0
        ? ['safa', 'safaDhikr', 'greenLights']
        : ['safaDhikr', 'greenLights'];

  const ring = (
    <View style={styles.ringWrap}>
      <Svg width={RING} height={RING}>
        {Array.from({ length: TOTAL }).map((_, i) => (
          <Circle
            key={i}
            cx={RING / 2}
            cy={RING / 2}
            r={RADIUS}
            fill="none"
            stroke={i < count ? (done ? theme.colors.goldBright : theme.colors.prayer) : theme.colors.surfaceSunken}
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={`${SEGMENT} ${CIRC - SEGMENT}`}
            strokeDashoffset={-(i * (SEGMENT + GAP)) + GAP / 2}
            transform={`rotate(-90 ${RING / 2} ${RING / 2})`}
          />
        ))}
      </Svg>
      <View style={styles.ringCenter} pointerEvents="none">
        {done ? (
          <Icon name="check-bold" size={64} color={theme.colors.accentGold} />
        ) : (
          <Animated.Text style={[styles.count, { transform: [{ scale: bump }] }]}>{count}</Animated.Text>
        )}
        <Text style={styles.countLabel}>{done ? 'all 7 done' : `of 7 ${unit}s`}</Text>
      </View>
    </View>
  );

  return (
    <ScreenContainer edgesTop={false}>
      <ScrollView contentContainerStyle={styles.content}>
        {done ? (
          <View style={styles.tapZone}>
            {ring}
            <Text style={styles.headline}>{headline}</Text>
            <Text style={styles.detail}>{detail}</Text>
            <PressableScale
              style={[styles.bigButton, styles.bigButtonNext]}
              onPress={() => navigation.navigate('UmrahSection', { sectionId: kind === 'tawaf' ? 'prayer-zamzam' : 'halq' })}
            >
              <Text style={styles.bigButtonText}>{kind === 'tawaf' ? "Next: Two rak'ahs & Zamzam" : 'Next: Halq or Taqsir'}</Text>
              <Icon name="arrow-right" size={22} color="#FFFFFF" />
            </PressableScale>
          </View>
        ) : (
          // The whole upper area counts a tap: no aiming needed in a moving crowd.
          <PressableScale
            haptic={false}
            onPress={increment}
            style={[styles.tapZone, styles.tapZoneActive]}
            accessibilityRole="button"
            accessibilityLabel={`${Unit} ${count + 1} complete. Tap to count.`}
          >
            {ring}
            <Text style={styles.headline}>{headline}</Text>
            <Text style={styles.detail}>{detail}</Text>
            <View style={[styles.bigButton, theme.shadow.md]}>
              <Icon name="gesture-tap" size={26} color="#FFFFFF" />
              <Text style={styles.bigButtonText}>
                Tap to count {unit} {count + 1}
              </Text>
            </View>
          </PressableScale>
        )}

        <View style={styles.secondaryRow}>
          <Pressable
            style={[styles.secondaryButton, count === 0 && styles.secondaryDisabled]}
            disabled={count === 0}
            onPress={() => {
              tapHaptic();
              lastTap.current = 0;
              setCount(kind, count - 1);
            }}
          >
            <Icon name="undo-variant" size={18} color={theme.colors.textPrimary} />
            <Text style={styles.secondaryText}>Undo</Text>
          </Pressable>
          <Pressable
            style={[styles.secondaryButton, count === 0 && styles.secondaryDisabled]}
            disabled={count === 0}
            onPress={() => setConfirmReset(true)}
          >
            <Icon name="restart" size={18} color={theme.colors.textPrimary} />
            <Text style={styles.secondaryText}>Reset</Text>
          </Pressable>
        </View>

        <View style={styles.hint}>
          <Icon name="information-outline" size={18} color={theme.colors.accentGold} />
          <Text style={styles.hintText}>
            Unsure of the count? Go with the lower number you're certain of.
            {kind === 'tawaf' ? ' You will feel a strong buzz after round 3 (end of Raml) and round 7.' : ' You will feel a strong buzz after lap 7.'}
          </Text>
        </View>

        {kind === 'tawaf' && <MatafDiagram compact />}

        <Text style={styles.sectionLabel}>{kind === 'tawaf' ? "DU'AS FOR TAWAF" : "DU'AS FOR SA'I"}</Text>
        {duas.map((id) => (
          <DuaCard key={id} id={id} compact />
        ))}
      </ScrollView>

      <Dialog
        visible={confirmReset}
        title={`Reset the ${kind === 'tawaf' ? 'Tawaf' : "Sa'i"} counter?`}
        message="The count goes back to 0."
        buttons={[
          { label: 'Cancel', onPress: () => setConfirmReset(false), variant: 'secondary' },
          {
            label: 'Reset',
            variant: 'danger',
            onPress: () => {
              setConfirmReset(false);
              lastTap.current = 0;
              setCount(kind, 0);
            },
          },
        ]}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing.md, paddingBottom: theme.spacing.xxl * 2, alignItems: 'stretch' },
  tapZone: { borderRadius: 28, padding: theme.spacing.md, paddingTop: theme.spacing.lg },
  tapZoneActive: { backgroundColor: theme.colors.surface, borderWidth: 1, borderColor: theme.colors.border },
  ringWrap: { alignSelf: 'center', width: RING, height: RING },
  ringCenter: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' },
  count: {
    fontFamily: theme.font.extrabold,
    fontSize: 84,
    color: theme.colors.textPrimary,
    fontVariant: ['tabular-nums'],
    lineHeight: 96,
  },
  countLabel: { fontSize: theme.typography.body, color: theme.colors.textSecondary, fontWeight: '600' },
  headline: { fontSize: 24, fontWeight: '800', color: theme.colors.textPrimary, textAlign: 'center', marginTop: theme.spacing.lg, letterSpacing: -0.4 },
  detail: { fontSize: theme.typography.body, color: theme.colors.textSecondary, textAlign: 'center', lineHeight: 22, marginTop: 6, paddingHorizontal: theme.spacing.sm },
  bigButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: theme.colors.prayerDark,
    borderRadius: 22,
    minHeight: 72,
    paddingHorizontal: theme.spacing.md,
    marginTop: theme.spacing.lg,
  },
  bigButtonNext: { backgroundColor: theme.colors.prayerDeep },
  bigButtonText: { fontSize: 18, fontWeight: '800', color: '#FFFFFF', flexShrink: 1 },
  secondaryRow: { flexDirection: 'row', gap: 10, marginTop: theme.spacing.sm3 },
  secondaryButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.pill,
    paddingVertical: 12,
  },
  secondaryDisabled: { opacity: 0.4 },
  secondaryText: { fontSize: theme.typography.body, fontWeight: '700', color: theme.colors.textPrimary },
  hint: { flexDirection: 'row', gap: 8, backgroundColor: theme.colors.goldSubtle, borderRadius: theme.radius.control, padding: 12, marginTop: theme.spacing.md, marginBottom: theme.spacing.sm },
  hintText: { flex: 1, fontSize: theme.typography.label, color: theme.colors.textPrimary, lineHeight: 19 },
  sectionLabel: { fontSize: 11, fontWeight: '700', letterSpacing: 1, color: theme.colors.textTertiary, marginTop: theme.spacing.xl, marginBottom: 2, paddingHorizontal: 4 },
});

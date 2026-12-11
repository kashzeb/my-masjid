import { View, StyleSheet } from 'react-native';
import Svg, { Circle, Path, Line, Polygon, G, Text as SvgText, Rect } from 'react-native-svg';
import Text from '@/components/Text';
import { theme } from '@/constants/theme';

// Top-down view of the Ka'bah and the Tawaf route, north at the top.
// The Ka'bah's corners point roughly to the compass points: Black Stone
// (east, right), Iraqi (north), Shami (west), Yemeni (south). Walking with
// the Ka'bah on your left is counter-clockwise on this view:
// Black Stone → door → Iraqi corner → around Hijr Isma'il → Shami → Yemeni → Black Stone.

const SIZE = 340;
const C = SIZE / 2; // centre
const K = 52; // half-diagonal of the Ka'bah diamond
const PATH_R = 122; // radius of the walking route

const E = { x: C + K, y: C }; // Black Stone corner
const N = { x: C, y: C - K }; // Iraqi corner
const W = { x: C - K, y: C }; // Shami corner
const S = { x: C, y: C + K }; // Yemeni corner

/** Point on the walking circle at an angle in degrees (0 = east, counter-clockwise on screen). */
function onPath(deg: number, r = PATH_R) {
  const rad = (deg * Math.PI) / 180;
  return { x: C + r * Math.cos(rad), y: C - r * Math.sin(rad) };
}

/** Small arrowhead on the route pointing counter-clockwise (direction of Tawaf). */
function Arrow({ deg, color }: { deg: number; color: string }) {
  const p = onPath(deg);
  // Tangent for counter-clockwise travel on screen: rotate the radius by +90°.
  const angle = -deg - 90;
  return <Polygon points="-7,-6 7,0 -7,6" fill={color} transform={`translate(${p.x} ${p.y}) rotate(${angle})`} />;
}

interface MatafDiagramProps {
  /** Hide the numbered legend (e.g. when space is tight). */
  compact?: boolean;
}

export default function MatafDiagram({ compact }: MatafDiagramProps) {
  const green = theme.colors.prayer;
  const gold = theme.colors.goldBright;
  const label = theme.colors.textPrimary;
  const muted = theme.colors.textSecondary;
  const font = theme.font.bold;

  // Arc for the "Rabbanā ātinā" stretch: from the Yemeni corner (south, -90°) to the Black Stone (east, 0°).
  const arcStart = onPath(-88, PATH_R + 14);
  const arcEnd = onPath(-4, PATH_R + 14);

  return (
    <View style={[styles.card, theme.shadow.sm]}>
      <Text style={styles.eyebrow}>MATAF MAP · VIEW FROM ABOVE</Text>
      <View style={styles.svgWrap}>
        <Svg width="100%" height="100%" viewBox={`0 0 ${SIZE} ${SIZE}`}>
          {/* Mataf floor */}
          <Circle cx={C} cy={C} r={PATH_R + 30} fill={theme.colors.surfaceSunken} />

          {/* Walking route */}
          <Circle cx={C} cy={C} r={PATH_R} fill="none" stroke={green} strokeWidth={2.5} strokeDasharray="6 7" />
          {[120, 210, 300, 45].map((deg) => (
            <Arrow key={deg} deg={deg} color={green} />
          ))}

          {/* "Rabbanā ātinā" stretch between the Yemeni Corner and the Black Stone */}
          <Path
            d={`M ${arcStart.x} ${arcStart.y} A ${PATH_R + 14} ${PATH_R + 14} 0 0 0 ${arcEnd.x} ${arcEnd.y}`}
            fill="none"
            stroke={gold}
            strokeWidth={5}
            strokeLinecap="round"
          />

          {/* Start / end line (green light on the Masjid wall) */}
          <Line x1={E.x} y1={E.y} x2={SIZE - 6} y2={C} stroke={green} strokeWidth={4} />
          <Circle cx={SIZE - 10} cy={C} r={6} fill={green} />

          {/* Hijr Isma'il: semicircular wall beyond the north-west side */}
          <Path d={`M ${N.x - 2} ${N.y + 2} A 37 37 0 0 0 ${W.x + 2} ${W.y - 2}`} fill="none" stroke={muted} strokeWidth={4} strokeLinecap="round" />

          {/* Maqam Ibrahim, in front of the door (north-east side) */}
          <Rect x={C + 44} y={C - 70} width={12} height={12} rx={3} fill={gold} />

          {/* The Ka'bah */}
          <Polygon points={`${E.x},${E.y} ${N.x},${N.y} ${W.x},${W.y} ${S.x},${S.y}`} fill="#15130F" stroke={gold} strokeWidth={2} />
          {/* Kiswa band */}
          <Polygon
            points={`${E.x - 11},${E.y} ${N.x},${N.y + 11} ${W.x + 11},${W.y} ${S.x},${S.y - 11}`}
            fill="none"
            stroke={gold}
            strokeWidth={1}
            opacity={0.6}
          />
          {/* Door on the north-east wall, near the Black Stone */}
          <Line x1={C + 34} y1={C - 18} x2={C + 22} y2={C - 30} stroke={gold} strokeWidth={4} strokeLinecap="round" />

          {/* Black Stone marker */}
          <Circle cx={E.x} cy={E.y} r={7} fill={green} stroke="#FFFFFF" strokeWidth={2} />
          {/* Yemeni Corner marker */}
          <Circle cx={S.x} cy={S.y} r={6} fill={theme.colors.surface} stroke={gold} strokeWidth={2.5} />

          {/* Labels */}
          <G>
            <SvgText x={C} y={C + 5} fill={gold} fontSize={12} fontFamily={font} textAnchor="middle">
              KA'BAH
            </SvgText>
            <SvgText x={E.x + 12} y={E.y - 12} fill={green} fontSize={12} fontFamily={font}>
              ① Black Stone
            </SvgText>
            <SvgText x={E.x + 12} y={E.y + 20} fill={muted} fontSize={10} fontFamily={font}>
              start / end line
            </SvgText>
            <SvgText x={C + 62} y={C - 60} fill={label} fontSize={10} fontFamily={font}>
              Maqam Ibrahim
            </SvgText>
            <SvgText x={C + 40} y={C - 36} fill={muted} fontSize={10} fontFamily={font}>
              Door
            </SvgText>
            <SvgText x={C - 66} y={C - 52} fill={muted} fontSize={10} fontFamily={font} textAnchor="end">
              Hijr Isma'il
            </SvgText>
            <SvgText x={C - 66} y={C - 40} fill={muted} fontSize={9} fontFamily={font} textAnchor="end">
              (walk outside)
            </SvgText>
            <SvgText x={S.x - 10} y={S.y + 22} fill={label} fontSize={11} fontFamily={font} textAnchor="end">
              Yemeni Corner
            </SvgText>
            <SvgText x={C + 104} y={C + 152} fill={gold} fontSize={11} fontFamily={font} textAnchor="middle">
              Rabbanā ātinā…
            </SvgText>
            <SvgText x={C} y={24} fill={green} fontSize={10} fontFamily={font} textAnchor="middle">
              ↺ counter-clockwise · Ka'bah on your left
            </SvgText>
          </G>
        </Svg>
      </View>

      {!compact && (
        <View style={styles.legend}>
          {[
            'Start each round on the Black Stone line (green light on the wall). Face it, raise your right hand: "Bismillāhi, Allāhu akbar".',
            "Walk counter-clockwise, keeping the Ka'bah on your left.",
            "Stay outside the curved wall of Hijr Isma'il. It is part of the Ka'bah.",
            'At the Yemeni Corner, touch it with your right hand only if easy. Do not kiss or gesture.',
            'From the Yemeni Corner to the Black Stone (gold arc), recite "Rabbanā ātinā…".',
            'Reaching the Black Stone line again = one round complete.',
          ].map((text, i) => (
            <View key={i} style={styles.legendRow}>
              <View style={[styles.legendDot, i === 4 && { backgroundColor: theme.colors.goldSubtle }]}>
                <Text style={[styles.legendNumber, i === 4 && { color: theme.colors.accentGold }]}>{i + 1}</Text>
              </View>
              <Text style={styles.legendText}>{text}</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.md,
    marginVertical: theme.spacing.sm,
  },
  eyebrow: { fontSize: 11, fontWeight: '800', color: theme.colors.prayer, letterSpacing: 1 },
  svgWrap: { width: '100%', aspectRatio: 1, marginTop: 6 },
  legend: { gap: 10, marginTop: 6 },
  legendRow: { flexDirection: 'row', gap: 10 },
  legendDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: theme.colors.prayerSubtle,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  legendNumber: { fontSize: 12, fontWeight: '800', color: theme.colors.prayerSubtleText },
  legendText: { flex: 1, fontSize: theme.typography.label, color: theme.colors.textPrimary, lineHeight: 20 },
});

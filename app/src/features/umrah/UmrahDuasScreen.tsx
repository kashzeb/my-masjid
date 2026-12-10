import { ScrollView, StyleSheet } from 'react-native';
import Text from '@/components/Text';
import ScreenContainer from '@/components/ScreenContainer';
import { theme } from '@/constants/theme';
import DuaCard from './components/DuaCard';
import { DUA_GROUPS } from './content/duas';

export default function UmrahDuasScreen() {
  return (
    <ScreenContainer edgesTop={false}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.intro}>
          These du'as are useful throughout your journey. Your own heartfelt words, in any language, are always welcome. Tap
          the Aa button on any card to change the Arabic text size.
        </Text>

        {DUA_GROUPS.map((group) => (
          <ScrollGroup key={group.title} title={group.title} ids={group.ids} />
        ))}

        <Text style={styles.footer}>
          When du'as are most likely accepted: during Tawaf and Sa'i, on Safa and Marwah, while drinking Zamzam, in sujud,
          between the adhan and iqamah, in the last third of the night, while travelling, and when fasting.
        </Text>
      </ScrollView>
    </ScreenContainer>
  );
}

function ScrollGroup({ title, ids }: (typeof DUA_GROUPS)[number]) {
  return (
    <>
      <Text style={styles.groupTitle}>{title.toUpperCase()}</Text>
      {ids.map((id) => (
        <DuaCard key={id} id={id} />
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing.md, paddingBottom: theme.spacing.xxl * 2 },
  intro: { fontSize: theme.typography.body, color: theme.colors.textSecondary, lineHeight: 22, marginTop: theme.spacing.sm },
  groupTitle: { fontSize: 11, fontWeight: '700', letterSpacing: 1, color: theme.colors.textTertiary, marginTop: theme.spacing.xl, paddingHorizontal: 4 },
  footer: {
    fontSize: theme.typography.label,
    color: theme.colors.textPrimary,
    lineHeight: 20,
    backgroundColor: theme.colors.goldSubtle,
    borderRadius: theme.radius.card,
    padding: theme.spacing.md,
    marginTop: theme.spacing.xl,
  },
});

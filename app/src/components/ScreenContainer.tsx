import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet, ViewStyle } from 'react-native';
import { theme } from '@/constants/theme';

interface ScreenContainerProps {
  children: React.ReactNode;
  style?: ViewStyle;
  /**
   * Pad for the status bar. Leave on for screens without a navigation header;
   * turn off for screens shown under a stack header, which already handles it
   * (otherwise there's a double gap under the header).
   */
  edgesTop?: boolean;
}

export default function ScreenContainer({ children, style, edgesTop = true }: ScreenContainerProps) {
  return (
    <SafeAreaView edges={edgesTop ? ['top'] : []} style={[styles.container, style]}>
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.surfacePage },
});

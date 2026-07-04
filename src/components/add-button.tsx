import { Pressable, StyleSheet, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { useTheme } from '@/hooks/use-theme';

type AddButtonProps = Omit<PressableProps, 'style'> & {
  label?: string;
  style?: StyleProp<ViewStyle>;
};

export function AddButton({ label = '+', style, ...props }: AddButtonProps) {
  const theme = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Add todo"
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: theme.text,
          opacity: pressed ? 0.72 : 1,
        },
        style,
      ]}
      {...props}>
      <ThemedText style={[styles.label, { color: theme.background }]}>{label}</ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 28,
    lineHeight: 32,
    fontWeight: 500,
    marginTop: -2,
  },
});

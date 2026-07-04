import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type TodoActionsMenuProps = {
  isOpen: boolean;
  title: string;
  onToggle: () => void;
  onUpdate: () => void;
  onDelete: () => void;
};

export function TodoActionsMenu({
  isOpen,
  title,
  onToggle,
  onUpdate,
  onDelete,
}: TodoActionsMenuProps) {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Open actions for ${title}`}
        onPress={onToggle}
        style={({ pressed }) => [
          styles.menuButton,
          {
            backgroundColor: pressed ? theme.backgroundSelected : 'transparent',
          },
        ]}>
        <ThemedText style={styles.menuIcon}>...</ThemedText>
      </Pressable>

      {isOpen && (
        <ThemedView type="backgroundSelected" style={styles.menu}>
          <Pressable style={styles.menuItem} onPress={onUpdate}>
            <ThemedText type="smallBold">Update</ThemedText>
          </Pressable>
          <Pressable style={styles.menuItem} onPress={onDelete}>
            <ThemedText type="smallBold" style={styles.deleteText}>
              Delete
            </ThemedText>
          </Pressable>
        </ThemedView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    alignItems: 'flex-end',
  },
  menuButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuIcon: {
    fontSize: 18,
    lineHeight: 18,
    fontWeight: 700,
  },
  menu: {
    position: 'absolute',
    right: 0,
    top: 42,
    width: 128,
    borderRadius: Spacing.two,
    borderCurve: 'continuous',
    overflow: 'hidden',
    zIndex: 2,
  },
  menuItem: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
  deleteText: {
    color: '#d92d20',
  },
});

import { FlatList, Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { TodoActionsMenu } from '@/components/todo-actions-menu';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Todo } from '@/types/todo';

type TodoListProps = {
  todos: Todo[];
  openMenuTodoId: string | null;
  onToggleCompleted: (todo: Todo) => void;
  onToggleMenu: (todoId: string) => void;
  onUpdate: (todo: Todo) => void;
  onDelete: (todoId: string) => void;
};

function formatCreatedAt(createdAt: number | string) {
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(createdAt));
}

export function TodoList({
  todos,
  openMenuTodoId,
  onToggleCompleted,
  onToggleMenu,
  onUpdate,
  onDelete,
}: TodoListProps) {
  const theme = useTheme();
  console.log(todos);
  
  return (
    <FlatList
      data={todos}
      keyExtractor={(item) => item.id}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.listContent}
      renderItem={({ item }) => (
        <ThemedView type="backgroundElement" style={styles.todoCard}>
          <Pressable
            accessibilityRole="checkbox"
            accessibilityState={{ checked: item.completed }}
            accessibilityLabel={`${item.completed ? 'Mark incomplete' : 'Mark complete'} ${item.title}`}
            onPress={() => onToggleCompleted(item)}
            style={[
              styles.checkbox,
              {
                borderColor: item.completed ? theme.text : theme.textSecondary,
                backgroundColor: item.completed ? theme.text : 'transparent',
              },
            ]}>
            {item.completed ? <View style={[styles.checkboxDot, { backgroundColor: theme.background }]} /> : null}
          </Pressable>

          <View style={styles.todoCopy}>
            <ThemedText
              style={[
                styles.todoTitle,
                item.completed && styles.completedText,
                item.completed && { color: theme.textSecondary },
              ]}>
              {item.title}
            </ThemedText>
            {item.description ? (
              <ThemedText
                themeColor="textSecondary"
                style={item.completed ? styles.completedText : undefined}>
                {item.description}
              </ThemedText>
            ) : null}
            <View style={styles.dateContainer}>
              <View style={styles.dateItem}>
                <ThemedText type="small" themeColor="textSecondary">
                  Created
                </ThemedText>
                <ThemedText type="small">
                  {formatCreatedAt(item.createdAt)}
                </ThemedText>
              </View>

              <View style={styles.dateItem}>
                <ThemedText type="small" themeColor="textSecondary">
                  Due
                </ThemedText>
                <ThemedText
                  type="small"
                  style={{ color: item.completed ? theme.textSecondary : '#d97706' }}>
                  {formatCreatedAt(item.dueDate)}
                </ThemedText>
              </View>
            </View>
          </View>

          <TodoActionsMenu
            isOpen={openMenuTodoId === item.id}
            title={item.title}
            onToggle={() => onToggleMenu(item.id)}
            onUpdate={() => onUpdate(item)}
            onDelete={() => onDelete(item.id)}
          />
        </ThemedView>
      )}
    />
  );
}

const styles = StyleSheet.create({
  dateContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  dateItem: {
    flex: 1,
  },
  listContent: {
    gap: Spacing.three,
    paddingBottom: Spacing.four,
  },
  todoCard: {
    borderRadius: Spacing.three,
    borderCurve: 'continuous',
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.three,
    padding: Spacing.three,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.half,
  },
  checkboxDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  todoCopy: {
    flex: 1,
    gap: Spacing.two,
  },
  todoTitle: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: 700,
  },
  completedText: {
    textDecorationLine: 'line-through',
  },
});

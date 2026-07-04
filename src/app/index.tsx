import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  type TodoDraft,
  useCreateTodoMutation,
  useDeleteTodoMutation,
  useGetTodosQuery,
  useUpdateTodoMutation,
} from '@/api/todos-api';
import { AddButton } from '@/components/add-button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { TodoEditor } from '@/components/todo-editor';
import { TodoList } from '@/components/todo-list';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Todo } from '@/types/todo';

function getCreatedAtTime(todo: Todo) {
  return new Date(todo.createdAt).getTime() || 0;
}

export default function HomeScreen() {
  const theme = useTheme();
  const [openMenuTodoId, setOpenMenuTodoId] = useState<string | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  const { data: todos = [], error, isFetching, isLoading, refetch } = useGetTodosQuery();
  const [createTodo, createTodoState] = useCreateTodoMutation();
  const [updateTodo, updateTodoState] = useUpdateTodoMutation();
  const [deleteTodoMutation, deleteTodoState] = useDeleteTodoMutation();

  const hasTodos = todos.length > 0;
  const isSaving = createTodoState.isLoading || updateTodoState.isLoading;
  const isMutating = isSaving || deleteTodoState.isLoading;

  const sortedTodos = useMemo(
    () => [...todos].sort((first, second) => getCreatedAtTime(second) - getCreatedAtTime(first)),
    [todos],
  );

  function openCreateTodo() {
    setOpenMenuTodoId(null);
    setEditingTodo(null);
    setIsEditorOpen(true);
  }

  function openUpdateTodo(todo: Todo) {
    setOpenMenuTodoId(null);
    setEditingTodo(todo);
    setIsEditorOpen(true);
  }

  function closeEditor() {
    setIsEditorOpen(false);
    setEditingTodo(null);
  }

  async function saveTodo(draft: TodoDraft) {
    try {
      if (editingTodo) {
        await updateTodo({
          id: editingTodo.id,
          title: draft.title,
          description: draft.description,
          dueDate: draft.dueDate,
          completed: editingTodo.completed,
        }).unwrap();
      } else {
        await createTodo({
          title: draft.title,
          description: draft.description,
          dueDate: draft.dueDate,
          completed: false,
        }).unwrap();
      }

      closeEditor();
    } catch {
      // Keep the editor open so the user can retry.
    }
  }

  async function toggleTodoCompleted(todoToToggle: Todo) {
    setOpenMenuTodoId(null);
    try {
      await updateTodo({
        id: todoToToggle.id,
        title: todoToToggle.title,
        description: todoToToggle.description,
        dueDate: todoToToggle.dueDate,
        completed: !todoToToggle.completed,
      }).unwrap();
    } catch {
      // RTK Query keeps the cached todo unchanged when the request fails.
    }
  }

  async function deleteTodo(todoId: string) {
    setOpenMenuTodoId(null);
    try {
      await deleteTodoMutation(todoId).unwrap();
    } catch {
      // Leave the row in place so the user can retry.
    }
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.topAction}>
          <ThemedText type="subtitle" style={styles.emptyTitle}>
            Task Manager
          </ThemedText>
          <AddButton disabled={isMutating} onPress={openCreateTodo} />
        </View>

        {isLoading ? (
          <ThemedView type="backgroundElement" style={styles.emptyState}>
            <ThemedText type="subtitle" style={styles.emptyTitle}>
              Loading todos
            </ThemedText>
          </ThemedView>
        ) : error ? (
          <ThemedView type="backgroundElement" style={styles.emptyState}>
            <ThemedText type="subtitle" style={styles.emptyTitle}>
              Unable to load todos
            </ThemedText>
            <ThemedText themeColor="textSecondary" style={styles.emptyMessage}>
              Check that your API is running at localhost:8000.
            </ThemedText>
            <Pressable
              accessibilityRole="button"
              onPress={() => refetch()}
              style={({ pressed }) => [
                styles.primaryButton,
                {
                  backgroundColor: theme.text,
                  opacity: pressed ? 0.72 : 1,
                },
              ]}>
              <ThemedText style={[styles.primaryButtonText, { color: theme.background }]}>
                Retry
              </ThemedText>
            </Pressable>
          </ThemedView>
        ) : hasTodos ? (
          <TodoList
            todos={sortedTodos}
            openMenuTodoId={openMenuTodoId}
            onToggleCompleted={toggleTodoCompleted}
            onToggleMenu={(todoId) =>
              setOpenMenuTodoId((currentTodoId) => (currentTodoId === todoId ? null : todoId))
            }
            onUpdate={openUpdateTodo}
            onDelete={deleteTodo}
          />
        ) : (
          <ThemedView type="backgroundElement" style={styles.emptyState}>
            <ThemedText type="subtitle" style={styles.emptyTitle}>
              No todo present
            </ThemedText>
            <ThemedText themeColor="textSecondary" style={styles.emptyMessage}>
              Tap the plus button to add your first todo.
            </ThemedText>
            <Pressable
              accessibilityRole="button"
              onPress={openCreateTodo}
              style={({ pressed }) => [
                styles.primaryButton,
                {
                  backgroundColor: theme.text,
                  opacity: pressed ? 0.72 : 1,
                },
              ]}>
              <ThemedText style={[styles.primaryButtonText, { color: theme.background }]}>
                Add your first todo
              </ThemedText>
            </Pressable>
          </ThemedView>
        )}

        {isFetching && !isLoading ? (
          <ThemedText type="small" themeColor="textSecondary" style={styles.syncText}>
            Syncing todos...
          </ThemedText>
        ) : null}

        <TodoEditor
          visible={isEditorOpen}
          isSaving={isSaving}
          todo={editingTodo}
          onClose={closeEditor}
          onSave={saveTodo}
        />
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  safeArea: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    gap: Spacing.three,
  },
  topAction: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.three,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Spacing.three,
    borderCurve: 'continuous',
    padding: Spacing.four,
    gap: Spacing.three,
  },
  emptyTitle: {
    textAlign: 'center',
  },
  emptyMessage: {
    textAlign: 'center',
    maxWidth: 320,
  },
  primaryButton: {
    minHeight: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.four,
  },
  primaryButtonText: {
    fontWeight: 700,
  },
  syncText: {
    textAlign: 'center',
  },
});

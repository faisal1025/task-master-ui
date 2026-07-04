import { useEffect, useState } from 'react';
import { Modal, Pressable, StyleSheet, TextInput, View, Platform } from 'react-native';
// import DateTimePicker from '@react-native-community/datetimepicker';


import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Todo } from '@/types/todo';
import DueDatePicker from './due-datepicker';

type TodoDraft = {
  title: string;
  description: string;
  dueDate: number | string;
};

type TodoEditorProps = {
  visible: boolean;
  isSaving?: boolean;
  todo: Todo | null;
  onClose: () => void;
  onSave: (draft: TodoDraft) => void;
};

export function TodoEditor({ visible, isSaving = false, todo, onClose, onSave }: TodoEditorProps) {
  const theme = useTheme();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState<Date>(new Date());
  const [showDueDatePicker, setShowDueDatePicker] = useState(false);
  const canSave = title.trim().length > 0 && !isSaving;


  useEffect(() => {
    if (!visible) {
      return;
    }

    setTitle(todo?.title ?? '');
    setDescription(todo?.description ?? '');
    setDueDate(todo?.dueDate ? new Date(todo.dueDate) : new Date());
  }, [todo, visible]);

  function handleSave() {
    if (!canSave) {
      return;
    }

    onSave({
      title: title.trim(),
      description: description.trim(),
      dueDate: dueDate.toISOString()
    });
  }

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.modalBackdrop}>
        <ThemedView type="background" style={styles.modalCard}>
          <ThemedText type="subtitle">{todo ? 'Update todo' : 'Add todo'}</ThemedText>
          <TextInput
            autoFocus
            placeholder="Title"
            placeholderTextColor={theme.textSecondary}
            value={title}
            onChangeText={setTitle}
            style={[
              styles.input,
              {
                backgroundColor: theme.backgroundElement,
                color: theme.text,
                borderColor: theme.backgroundSelected,
              },
            ]}
          />
          <TextInput
            multiline
            placeholder="Description"
            placeholderTextColor={theme.textSecondary}
            value={description}
            onChangeText={setDescription}
            style={[
              styles.input,
              styles.descriptionInput,
              {
                backgroundColor: theme.backgroundElement,
                color: theme.text,
                borderColor: theme.backgroundSelected,
              },
            ]}
          />

          {/* <DateTimePicker
            mode="single"
            date={dueDate}
            onChange={({ date }) => {
              if (date) {
                setDueDate(date as Date);
              }
            }}
            styles={{
              ...defaultStyles,
              day: {
                ...defaultStyles.day,
                color: "#fff",
              },
              weekday_label: {
                ...defaultStyles.weekday_label,
                color: "#fff",
              },
              month_label: {
                ...defaultStyles.month_label,
                color: "#fff",
              },
              year_label: {
                ...defaultStyles.year_label,
                color: "#fff",
              }
            }}
          /> */}
          
            <Pressable
            onPress={() => setShowDueDatePicker(true)}
            style={[
              styles.input,
              {
                justifyContent: 'center',
                backgroundColor: theme.backgroundElement,
                borderColor: theme.backgroundSelected,
              },
            ]}>
            <ThemedText>
              Deadline: {dueDate.toLocaleString()}
            </ThemedText>
          </Pressable>

          <DueDatePicker
            visible={showDueDatePicker}
            value={dueDate}
            setDate={setDueDate}
            onClose={() => setShowDueDatePicker(false)}
          />

          <View style={styles.modalActions}>
            <Pressable style={styles.secondaryButton} onPress={onClose}>
              <ThemedText type="smallBold">Cancel</ThemedText>
            </Pressable>
            <Pressable
              style={[
                styles.saveButton,
                {
                  backgroundColor: theme.text,
                  opacity: canSave ? 1 : 0.4,
                },
              ]}
              disabled={!canSave}
              onPress={handleSave}>
              <ThemedText style={[styles.saveButtonText, { color: theme.background }]}>
                {isSaving ? 'Saving' : 'Save'}
              </ThemedText>
            </Pressable>
          </View>
        </ThemedView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalBackdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.32)',
  },
  modalCard: {
    gap: Spacing.three,
    padding: Spacing.four,
    borderTopLeftRadius: Spacing.four,
    borderTopRightRadius: Spacing.four,
  },
  input: {
    minHeight: 52,
    borderWidth: 1,
    borderRadius: Spacing.two,
    borderCurve: 'continuous',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
    fontSize: 16,
  },
  descriptionInput: {
    minHeight: 112,
    textAlignVertical: 'top',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: Spacing.two,
  },
  secondaryButton: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: Spacing.three,
  },
  saveButton: {
    minHeight: 44,
    borderRadius: 22,
    justifyContent: 'center',
    paddingHorizontal: Spacing.four,
  },
  saveButtonText: {
    fontWeight: 700,
  },
});

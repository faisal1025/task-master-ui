import { useEffect, useState } from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import DateTimePicker, {
  useDefaultStyles,
} from "react-native-ui-datepicker";
import dayjs, { Dayjs } from 'dayjs';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type DueDatePickerProps = {
  visible: boolean;
  value: Date;
  setDate: (date: Date) => void;
  onClose: () => void;
};

export default function DueDatePicker({
  visible,
  value,
  setDate,
  onClose,
}: DueDatePickerProps) {
  const theme = useTheme();
    const defaultStyles = useDefaultStyles();
  const [selectedDate, setSelectedDate] = useState<Dayjs>(dayjs(value));

  useEffect(() => {
    setSelectedDate(dayjs(value));
  }, [value, visible]);

  function handleSave() {
    setDate(selectedDate.toDate());
    onClose();
  }

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.backdrop}>
        <ThemedView type="background" style={styles.card}>
          <ThemedText type="subtitle">
            Select Deadline
          </ThemedText>

          <DateTimePicker
            mode="single"
            date={selectedDate}
            onChange={({ date }) => {
              if (date) {
                setSelectedDate(dayjs(date));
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
          />

          <View style={styles.actions}>
            <Pressable onPress={onClose}>
              <ThemedText>Cancel</ThemedText>
            </Pressable>

            <Pressable
              style={[
                styles.saveButton,
                { backgroundColor: theme.text },
              ]}
              onPress={handleSave}
            >
              <ThemedText style={{ color: theme.background }}>
                Save
              </ThemedText>
            </Pressable>
          </View>
        </ThemedView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
    padding: 20,
  },
  card: {
    borderRadius: 16,
    padding: 16,
    gap: 16,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 16,
  },
  saveButton: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 8,
  },
});
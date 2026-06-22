import { Trash2 } from 'lucide-react-native';
import { Modal, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from '../theme';
import { Task } from '../types/task';
import { AppButton } from './AppButton';

type DeleteTaskDialogProps = {
  onCancel: () => void;
  onConfirm: () => void;
  task: Task | null;
  visible: boolean;
};

export function DeleteTaskDialog({ onCancel, onConfirm, task, visible }: DeleteTaskDialogProps) {
  return (
    <Modal animationType="fade" onRequestClose={onCancel} transparent visible={visible}>
      <View style={styles.backdrop}>
        <View style={styles.dialog}>
          <View style={styles.iconWrap}>
            <Trash2 color={colors.danger} size={24} strokeWidth={2.4} />
          </View>
          <Text style={styles.title}>Delete task?</Text>
          <Text style={styles.message}>
            {task ? `This will remove "${task.title}" from your task list.` : 'This task will be removed.'}
          </Text>
          <View style={styles.actions}>
            <AppButton label="Cancel" onPress={onCancel} variant="secondary" />
            <AppButton icon={Trash2} label="Delete" onPress={onConfirm} variant="danger" />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  actions: {
    gap: spacing.md,
    marginTop: spacing.lg,
  },
  backdrop: {
    alignItems: 'center',
    backgroundColor: 'rgba(17, 24, 39, 0.42)',
    flex: 1,
    justifyContent: 'center',
    padding: spacing.lg,
  },
  dialog: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    maxWidth: 420,
    padding: spacing.xl,
    shadowColor: colors.shadow,
    shadowOffset: { height: 12, width: 0 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
    width: '100%',
  },
  iconWrap: {
    alignItems: 'center',
    backgroundColor: colors.dangerSoft,
    borderRadius: radius.md,
    height: 52,
    justifyContent: 'center',
    marginBottom: spacing.md,
    width: 52,
  },
  message: {
    color: colors.mutedText,
    fontSize: 15,
    lineHeight: 22,
  },
  title: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 0,
    marginBottom: spacing.sm,
  },
});

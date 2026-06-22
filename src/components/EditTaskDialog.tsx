import { Pencil } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Modal, StyleSheet, Text, TextInput, View } from 'react-native';

import { colors, radius, spacing } from '../theme';
import { Task, TaskInput } from '../types/task';
import { AppButton } from './AppButton';

type FormErrors = {
  description?: string;
  title?: string;
};

type EditTaskDialogProps = {
  isSaving?: boolean;
  onCancel: () => void;
  onSave: (input: TaskInput) => void;
  task: Task | null;
  visible: boolean;
};

export function EditTaskDialog({ isSaving = false, onCancel, onSave, task, visible }: EditTaskDialogProps) {
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [title, setTitle] = useState('');

  useEffect(() => {
    if (!task || !visible) {
      return;
    }

    setTitle(task.title);
    setDescription(task.description);
    setErrors({});
  }, [task, visible]);

  function handleSave() {
    const nextErrors: FormErrors = {};

    if (title.trim().length < 3) {
      nextErrors.title = 'Title must be at least 3 characters.';
    }

    if (description.trim().length < 5) {
      nextErrors.description = 'Description must be at least 5 characters.';
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    onSave({ description, title });
  }

  return (
    <Modal animationType="fade" onRequestClose={onCancel} transparent visible={visible}>
      <View style={styles.backdrop}>
        <View style={styles.dialog}>
          <View style={styles.header}>
            <View style={styles.iconWrap}>
              <Pencil color={colors.primaryDark} size={23} strokeWidth={2.4} />
            </View>
            <View style={styles.headerText}>
              <Text style={styles.title}>Edit task</Text>
              <Text style={styles.caption}>Update the title or description.</Text>
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Title</Text>
            <TextInput
              onChangeText={(value) => {
                setTitle(value);
                if (errors.title) {
                  setErrors((current) => ({ ...current, title: undefined }));
                }
              }}
              placeholder="Task title"
              placeholderTextColor={colors.faintText}
              style={[styles.input, errors.title && styles.invalidInput]}
              value={title}
            />
            {errors.title ? <Text style={styles.errorText}>{errors.title}</Text> : null}
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Description</Text>
            <TextInput
              multiline
              onChangeText={(value) => {
                setDescription(value);
                if (errors.description) {
                  setErrors((current) => ({ ...current, description: undefined }));
                }
              }}
              placeholder="Short description"
              placeholderTextColor={colors.faintText}
              style={[styles.input, styles.textArea, errors.description && styles.invalidInput]}
              textAlignVertical="top"
              value={description}
            />
            {errors.description ? <Text style={styles.errorText}>{errors.description}</Text> : null}
          </View>

          <View style={styles.actions}>
            <AppButton disabled={isSaving} label="Cancel" onPress={onCancel} variant="secondary" />
            <AppButton
              icon={Pencil}
              isLoading={isSaving}
              label="Save changes"
              loadingLabel="Saving..."
              onPress={handleSave}
            />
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
  caption: {
    color: colors.mutedText,
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 20,
  },
  dialog: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    gap: spacing.lg,
    maxWidth: 460,
    padding: spacing.xl,
    shadowColor: colors.shadow,
    shadowOffset: { height: 12, width: 0 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
    width: '100%',
  },
  errorText: {
    color: colors.danger,
    fontSize: 13,
    fontWeight: '700',
    marginTop: spacing.xs,
  },
  fieldGroup: {
    gap: spacing.sm,
  },
  fieldLabel: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '800',
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.md,
  },
  headerText: {
    flex: 1,
  },
  iconWrap: {
    alignItems: 'center',
    backgroundColor: colors.primarySoft,
    borderRadius: radius.md,
    height: 52,
    justifyContent: 'center',
    width: 52,
  },
  input: {
    backgroundColor: colors.surfaceRaised,
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1,
    color: colors.text,
    fontSize: 16,
    minHeight: 50,
    paddingHorizontal: spacing.md,
  },
  invalidInput: {
    borderColor: colors.danger,
  },
  textArea: {
    minHeight: 104,
    paddingTop: spacing.md,
  },
  title: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 0,
  },
});

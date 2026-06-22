import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CalendarClock, CheckCircle2, Circle, Trash2 } from 'lucide-react-native';
import { useLayoutEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppButton } from '../components/AppButton';
import { DeleteTaskDialog } from '../components/DeleteTaskDialog';
import { EmptyState } from '../components/EmptyState';
import { useTasks } from '../context/TasksContext';
import { useResponsiveLayout } from '../hooks/useResponsiveLayout';
import { RootStackParamList } from '../navigation/types';
import { colors, layout, radius, spacing } from '../theme';
import { formatCreatedAt } from '../utils/date';

type Props = NativeStackScreenProps<RootStackParamList, 'TaskDetails'>;

export function TaskDetailsScreen({ navigation, route }: Props) {
  const { isCompact, isWide } = useResponsiveLayout();
  const { deleteTask, getTaskById, toggleTask } = useTasks();
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const task = getTaskById(route.params.taskId);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: task ? task.title : 'Task details',
    });
  }, [navigation, task]);

  function handleDelete() {
    if (!task) {
      return;
    }

    setIsDeleteOpen(true);
  }

  function confirmDelete() {
    if (!task) {
      return;
    }

    deleteTask(task.id);
    setIsDeleteOpen(false);
    navigation.goBack();
  }

  if (!task) {
    return (
      <SafeAreaView edges={['bottom']} style={styles.safeArea}>
        <View style={[styles.content, styles.emptyContent]}>
          <EmptyState message="This task may have been deleted." title="Task not found" />
          <AppButton label="Back to list" onPress={() => navigation.goBack()} variant="secondary" />
        </View>
      </SafeAreaView>
    );
  }

  const StatusIcon = task.completed ? CheckCircle2 : Circle;

  return (
    <SafeAreaView edges={['bottom']} style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          isCompact && styles.contentCompact,
          isWide && styles.contentWide,
        ]}
      >
        <View style={styles.page}>
          <View style={[styles.card, isWide && styles.cardWide]}>
            <View style={[styles.statusBadge, task.completed ? styles.doneBadge : styles.openBadge]}>
              <StatusIcon
                color={task.completed ? colors.success : colors.amber}
                size={18}
                strokeWidth={2.3}
              />
              <Text style={[styles.statusText, task.completed ? styles.doneText : styles.openText]}>
                {task.completed ? 'Completed' : 'Open'}
              </Text>
            </View>

            <Text style={[styles.title, isCompact && styles.titleCompact]}>{task.title}</Text>
            <Text style={styles.description}>{task.description}</Text>

            <View style={styles.metaRow}>
              <CalendarClock color={colors.mutedText} size={17} strokeWidth={2.2} />
              <Text style={styles.metaText}>Created {formatCreatedAt(task.createdAt)}</Text>
            </View>
          </View>

          <View style={[styles.actions, isWide && styles.actionsWide]}>
            <AppButton
              icon={StatusIcon}
              label={task.completed ? 'Mark as open' : 'Mark complete'}
              onPress={() => toggleTask(task.id)}
              style={isWide && styles.actionButtonWide}
              variant={task.completed ? 'secondary' : 'primary'}
            />
            <AppButton
              icon={Trash2}
              label="Delete task"
              onPress={handleDelete}
              style={isWide && styles.actionButtonWide}
              variant="danger"
            />
          </View>
          <DeleteTaskDialog
            onCancel={() => setIsDeleteOpen(false)}
            onConfirm={confirmDelete}
            task={task}
            visible={isDeleteOpen}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  actionButtonWide: {
    flex: 1,
  },
  actions: {
    gap: spacing.md,
  },
  actionsWide: {
    flexDirection: 'row',
  },
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1,
    gap: spacing.lg,
    padding: spacing.xl,
    shadowColor: colors.shadow,
    shadowOffset: { height: 8, width: 0 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
  },
  cardWide: {
    padding: spacing.xxl,
  },
  content: {
    gap: spacing.lg,
    padding: spacing.lg,
  },
  contentCompact: {
    padding: spacing.md,
  },
  contentWide: {
    alignItems: 'center',
  },
  description: {
    color: colors.mutedText,
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 25,
  },
  doneBadge: {
    backgroundColor: colors.successSoft,
  },
  doneText: {
    color: colors.success,
  },
  metaRow: {
    alignItems: 'center',
    borderTopColor: colors.border,
    borderTopWidth: 1,
    flexDirection: 'row',
    gap: spacing.sm,
    paddingTop: spacing.lg,
  },
  metaText: {
    color: colors.mutedText,
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
  },
  openBadge: {
    backgroundColor: colors.amberSoft,
  },
  openText: {
    color: colors.amber,
  },
  emptyContent: {
    flex: 1,
  },
  page: {
    gap: spacing.lg,
    maxWidth: 720,
    width: '100%',
  },
  safeArea: {
    backgroundColor: colors.background,
    flex: 1,
  },
  statusBadge: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: radius.md,
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '800',
  },
  title: {
    color: colors.text,
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: 0,
    lineHeight: 38,
    maxWidth: layout.maxContentWidth,
  },
  titleCompact: {
    fontSize: 27,
    lineHeight: 33,
  },
});

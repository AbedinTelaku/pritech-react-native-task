import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CheckCircle2, ListFilter, Plus, Search } from 'lucide-react-native';
import { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppButton } from '../components/AppButton';
import { DeleteTaskDialog } from '../components/DeleteTaskDialog';
import { EditTaskDialog } from '../components/EditTaskDialog';
import { EmptyState } from '../components/EmptyState';
import { FeedbackToast, FeedbackToastMessage } from '../components/FeedbackToast';
import { FilterTabs } from '../components/FilterTabs';
import { RemoteIdeas } from '../components/RemoteIdeas';
import { TaskCard } from '../components/TaskCard';
import { useTasks } from '../context/TasksContext';
import { useRemoteTaskIdeas } from '../hooks/useRemoteTaskIdeas';
import { useResponsiveLayout } from '../hooks/useResponsiveLayout';
import { RootStackParamList } from '../navigation/types';
import { colors, layout, radius, spacing } from '../theme';
import { RemoteTaskIdea, Task, TaskStatusFilter } from '../types/task';

type Props = NativeStackScreenProps<RootStackParamList, 'Tasks'>;

type FormErrors = {
  description?: string;
  title?: string;
};

const ACTION_FEEDBACK_DELAY_MS = 320;

function waitForActionFeedback() {
  return new Promise((resolve) => setTimeout(resolve, ACTION_FEEDBACK_DELAY_MS));
}

export function TaskListScreen({ navigation }: Props) {
  const { isCompact, isWide } = useResponsiveLayout();
  const { addTask, deleteTask, error, isLoading, tasks, toggleTask, updateTask } = useTasks();
  const taskIdeas = useRemoteTaskIdeas();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [feedback, setFeedback] = useState<FeedbackToastMessage | null>(null);
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [isUpdatingTask, setIsUpdatingTask] = useState(false);
  const [pendingDeleteTask, setPendingDeleteTask] = useState<Task | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<TaskStatusFilter>('all');

  const taskStats = useMemo(() => {
    const completed = tasks.filter((task) => task.completed).length;
    return {
      active: tasks.length - completed,
      completed,
      total: tasks.length,
    };
  }, [tasks]);

  const completionPercent = taskStats.total > 0 ? Math.round((taskStats.completed / taskStats.total) * 100) : 0;

  const filteredTasks = useMemo(() => {
    const normalizedSearch = searchQuery.trim().toLowerCase();

    return tasks.filter((task) => {
      const matchesSearch = task.title.toLowerCase().includes(normalizedSearch);
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'active' && !task.completed) ||
        (statusFilter === 'completed' && task.completed);

      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter, tasks]);

  const hideFeedback = useCallback(() => {
    setFeedback(null);
  }, []);

  const showFeedback = useCallback((message: string, tone: FeedbackToastMessage['tone'] = 'success') => {
    setFeedback({
      id: Date.now(),
      message,
      tone,
    });
  }, []);

  function validateForm() {
    const nextErrors: FormErrors = {};

    if (title.trim().length < 3) {
      nextErrors.title = 'Title must be at least 3 characters.';
    }

    if (description.trim().length < 5) {
      nextErrors.description = 'Description must be at least 5 characters.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit() {
    if (!validateForm()) {
      showFeedback('Please fix the highlighted fields.', 'error');
      return;
    }

    setIsAddingTask(true);

    try {
      await waitForActionFeedback();
      addTask({ description, title });
      setTitle('');
      setDescription('');
      setErrors({});
      Keyboard.dismiss();
      showFeedback('Task added successfully.');
    } finally {
      setIsAddingTask(false);
    }
  }

  function handleAddIdea(idea: RemoteTaskIdea) {
    addTask({
      description: 'Suggested by JSONPlaceholder public API.',
      title: idea.title,
    });
    showFeedback('Remote idea added to your tasks.');
  }

  function handleDelete(task: Task) {
    setPendingDeleteTask(task);
  }

  function handleEdit(task: Task) {
    setEditingTask(task);
  }

  function handleToggle(task: Task) {
    toggleTask(task.id);
    showFeedback(task.completed ? 'Task marked as open.' : 'Task marked complete.', 'info');
  }

  function confirmDelete() {
    if (!pendingDeleteTask) {
      return;
    }

    deleteTask(pendingDeleteTask.id);
    setPendingDeleteTask(null);
    showFeedback('Task deleted successfully.');
  }

  async function confirmUpdate(input: { description: string; title: string }) {
    if (!editingTask) {
      return;
    }

    setIsUpdatingTask(true);

    try {
      await waitForActionFeedback();
      updateTask(editingTask.id, input);
      setEditingTask(null);
      showFeedback('Task updated successfully.');
    } finally {
      setIsUpdatingTask(false);
    }
  }

  const listEmptyTitle = tasks.length === 0 ? 'No tasks yet' : 'No matching tasks';
  const listEmptyMessage =
    tasks.length === 0
      ? 'Add your first task or import one of the remote ideas.'
      : 'Try another search term or status filter.';

  return (
    <SafeAreaView edges={['bottom']} style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 84 : 0}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={[
            styles.content,
            isCompact && styles.contentCompact,
            isWide && styles.contentWide,
          ]}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.page}>
            <View style={[styles.summary, isCompact && styles.summaryCompact]}>
              <View style={styles.summaryHeader}>
                <View style={styles.summaryCopy}>
                  <Text style={styles.eyebrow}>Personal task manager</Text>
                  <Text style={[styles.heading, isCompact && styles.headingCompact]}>
                    Plan, finish, repeat.
                  </Text>
                  <Text style={styles.subtitle}>A clean place for small tasks, quick decisions, and steady progress.</Text>
                </View>

                <View style={[styles.progressPanel, isCompact && styles.progressPanelCompact]}>
                  <View style={styles.progressTopRow}>
                    <Text style={styles.progressLabel}>Completion</Text>
                    <Text style={styles.progressValue}>{completionPercent}%</Text>
                  </View>
                  <View style={styles.progressTrack}>
                    <View style={[styles.progressFill, { width: `${completionPercent}%` }]} />
                  </View>
                </View>
              </View>

              <View style={styles.statsRow}>
                <View style={styles.statPill}>
                  <Text style={styles.statNumber}>{taskStats.total}</Text>
                  <Text style={styles.statLabel}>Total</Text>
                </View>
                <View style={styles.statPill}>
                  <Text style={styles.statNumber}>{taskStats.active}</Text>
                  <Text style={styles.statLabel}>Open</Text>
                </View>
                <View style={styles.statPill}>
                  <CheckCircle2 color={colors.success} size={18} strokeWidth={2.2} />
                  <Text style={styles.statLabel}>{taskStats.completed} done</Text>
                </View>
              </View>
            </View>

            <View style={[styles.mainGrid, isWide && styles.mainGridWide]}>
              <View style={[styles.sideColumn, isWide && styles.sideColumnWide]}>
                <View style={styles.form}>
                  <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Add task</Text>
                    <Text style={styles.sectionCaption}>Title and description are saved locally.</Text>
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

                  <AppButton
                    icon={Plus}
                    isLoading={isAddingTask}
                    label="Add task"
                    loadingLabel="Adding..."
                    onPress={handleSubmit}
                  />
                </View>

                {error ? <Text style={styles.storageError}>{error}</Text> : null}

                <RemoteIdeas
                  error={taskIdeas.error}
                  ideas={taskIdeas.ideas}
                  isLoading={taskIdeas.isLoading}
                  onAddIdea={handleAddIdea}
                  onReload={taskIdeas.reload}
                />
              </View>

              <View style={styles.taskColumn}>
                <View style={styles.toolsPanel}>
                  <View style={styles.searchWrap}>
                    <Search color={colors.mutedText} size={18} strokeWidth={2.2} />
                    <TextInput
                      onChangeText={setSearchQuery}
                      placeholder="Search by title"
                      placeholderTextColor={colors.faintText}
                      style={styles.searchInput}
                      value={searchQuery}
                    />
                  </View>

                  <View style={styles.filterBlock}>
                    <View style={styles.filterLabelRow}>
                      <ListFilter color={colors.mutedText} size={17} strokeWidth={2.2} />
                      <Text style={styles.filterLabel}>Status</Text>
                    </View>
                    <FilterTabs onChange={setStatusFilter} value={statusFilter} />
                  </View>
                </View>

                <View style={styles.taskHeader}>
                  <View>
                    <Text style={styles.sectionTitle}>Tasks</Text>
                    <Text style={styles.sectionCaption}>
                      {filteredTasks.length} visible from {tasks.length} saved
                    </Text>
                  </View>
                </View>

                {isLoading ? (
                  <View style={styles.loadingWrap}>
                    <ActivityIndicator color={colors.primary} />
                  </View>
                ) : filteredTasks.length > 0 ? (
                  <View style={styles.taskList}>
                    {filteredTasks.map((task) => (
                      <TaskCard
                        key={task.id}
                        onDelete={handleDelete}
                        onEdit={handleEdit}
                        onOpen={(selectedTask) => navigation.navigate('TaskDetails', { taskId: selectedTask.id })}
                        onToggle={handleToggle}
                        task={task}
                      />
                    ))}
                  </View>
                ) : (
                  <EmptyState message={listEmptyMessage} title={listEmptyTitle} />
                )}
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      <DeleteTaskDialog
        onCancel={() => setPendingDeleteTask(null)}
        onConfirm={confirmDelete}
        task={pendingDeleteTask}
        visible={Boolean(pendingDeleteTask)}
      />
      <EditTaskDialog
        isSaving={isUpdatingTask}
        onCancel={() => setEditingTask(null)}
        onSave={confirmUpdate}
        task={editingTask}
        visible={Boolean(editingTask)}
      />
      <FeedbackToast feedback={feedback} onDismiss={hideFeedback} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  contentCompact: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },
  contentWide: {
    alignItems: 'center',
  },
  errorText: {
    color: colors.danger,
    fontSize: 13,
    fontWeight: '700',
    marginTop: spacing.xs,
  },
  eyebrow: {
    color: colors.primaryDark,
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 0,
    marginBottom: spacing.xs,
    textTransform: 'uppercase',
  },
  fieldGroup: {
    gap: spacing.sm,
  },
  fieldLabel: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '800',
  },
  filterBlock: {
    gap: spacing.sm,
  },
  filterLabel: {
    color: colors.mutedText,
    fontSize: 13,
    fontWeight: '800',
  },
  filterLabelRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.xs,
  },
  form: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1,
    gap: spacing.lg,
    padding: spacing.xl,
    shadowColor: colors.shadow,
    shadowOffset: { height: 6, width: 0 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
  },
  heading: {
    color: colors.text,
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: 0,
    lineHeight: 38,
  },
  headingCompact: {
    fontSize: 27,
    lineHeight: 33,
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
  keyboardView: {
    flex: 1,
  },
  loadingWrap: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1,
    minHeight: 180,
    justifyContent: 'center',
  },
  mainGrid: {
    gap: spacing.lg,
  },
  mainGridWide: {
    alignItems: 'flex-start',
    flexDirection: 'row',
  },
  page: {
    gap: spacing.lg,
    maxWidth: layout.maxContentWidth,
    width: '100%',
  },
  progressFill: {
    backgroundColor: colors.primary,
    borderRadius: radius.sm,
    height: '100%',
  },
  progressLabel: {
    color: colors.mutedText,
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  progressPanel: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1,
    minWidth: 210,
    padding: spacing.lg,
  },
  progressPanelCompact: {
    minWidth: '100%',
  },
  progressTopRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  progressTrack: {
    backgroundColor: colors.backgroundDeep,
    borderRadius: radius.sm,
    height: 8,
    overflow: 'hidden',
  },
  progressValue: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '900',
  },
  safeArea: {
    backgroundColor: colors.background,
    flex: 1,
  },
  searchInput: {
    color: colors.text,
    flex: 1,
    fontSize: 15,
    minHeight: 48,
  },
  searchWrap: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  sectionCaption: {
    color: colors.mutedText,
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 19,
    marginTop: spacing.xs,
  },
  sectionHeader: {
    gap: spacing.xs,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 0,
  },
  sideColumn: {
    gap: spacing.lg,
  },
  sideColumnWide: {
    flexShrink: 0,
    width: layout.sideColumnWidth,
  },
  statLabel: {
    color: colors.mutedText,
    fontSize: 13,
    fontWeight: '800',
  },
  statNumber: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '900',
  },
  statPill: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.xs,
    minHeight: 44,
    paddingHorizontal: spacing.md,
  },
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  storageError: {
    backgroundColor: colors.dangerSoft,
    borderRadius: radius.md,
    color: colors.danger,
    fontSize: 14,
    fontWeight: '800',
    lineHeight: 20,
    padding: spacing.md,
  },
  subtitle: {
    color: colors.mutedText,
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 22,
    marginTop: spacing.sm,
    maxWidth: 520,
  },
  summary: {
    backgroundColor: colors.primarySoft,
    borderColor: '#A8ECDD',
    borderRadius: radius.md,
    borderWidth: 1,
    padding: spacing.xl,
  },
  summaryCompact: {
    padding: spacing.lg,
  },
  summaryCopy: {
    flex: 1,
  },
  summaryHeader: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.lg,
    justifyContent: 'space-between',
  },
  taskColumn: {
    flex: 1,
    gap: spacing.lg,
    minWidth: 0,
  },
  taskHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  taskList: {
    gap: spacing.md,
  },
  textArea: {
    minHeight: 104,
    paddingTop: spacing.md,
  },
  toolsPanel: {
    backgroundColor: colors.surfaceRaised,
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1,
    gap: spacing.md,
    padding: spacing.lg,
  },
});

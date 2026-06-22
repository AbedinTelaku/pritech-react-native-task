import { CalendarClock, CheckCircle2, ChevronRight, Circle, Pencil, Trash2 } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from '../theme';
import { Task } from '../types/task';
import { formatCreatedAt } from '../utils/date';
import { AppButton } from './AppButton';
import { IconButton } from './IconButton';

type TaskCardProps = {
  onDelete: (task: Task) => void;
  onEdit: (task: Task) => void;
  onOpen: (task: Task) => void;
  onToggle: (task: Task) => void;
  task: Task;
};

export function TaskCard({ onDelete, onEdit, onOpen, onToggle, task }: TaskCardProps) {
  const StatusIcon = task.completed ? CheckCircle2 : Circle;

  return (
    <View style={[styles.card, task.completed && styles.completedCard]}>
      <View style={styles.topRow}>
        <IconButton
          icon={StatusIcon}
          label={task.completed ? 'Mark task as open' : 'Mark task as complete'}
          onPress={() => onToggle(task)}
          tone={task.completed ? 'primary' : 'neutral'}
        />
        <View style={styles.textBlock}>
          <View style={[styles.statusChip, task.completed ? styles.doneChip : styles.openChip]}>
            <Text style={[styles.statusText, task.completed ? styles.doneText : styles.openText]}>
              {task.completed ? 'Done' : 'Open'}
            </Text>
          </View>
          <Text numberOfLines={2} style={[styles.title, task.completed && styles.completedTitle]}>
            {task.title}
          </Text>
          <Text numberOfLines={2} style={styles.description}>
            {task.description}
          </Text>
        </View>
      </View>

      <View style={styles.footer}>
        <View style={styles.dateRow}>
          <CalendarClock color={colors.mutedText} size={15} strokeWidth={2.1} />
          <Text style={styles.dateText}>{formatCreatedAt(task.createdAt)}</Text>
        </View>
        <View style={styles.footerActions}>
          <AppButton icon={Pencil} label="Edit" onPress={() => onEdit(task)} size="small" variant="secondary" />
          <AppButton icon={Trash2} label="Delete" onPress={() => onDelete(task)} size="small" variant="danger" />
          <AppButton icon={ChevronRight} label="Details" onPress={() => onOpen(task)} size="small" variant="ghost" />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1,
    padding: spacing.xl,
    shadowColor: colors.shadow,
    shadowOffset: { height: 6, width: 0 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
  },
  completedCard: {
    backgroundColor: colors.surfaceRaised,
    borderColor: '#BBF7D0',
  },
  completedTitle: {
    color: colors.success,
    textDecorationLine: 'line-through',
  },
  dateRow: {
    alignItems: 'center',
    flexDirection: 'row',
    flexShrink: 1,
    gap: spacing.xs,
  },
  dateText: {
    color: colors.mutedText,
    flexShrink: 1,
    fontSize: 12,
    fontWeight: '600',
  },
  description: {
    color: colors.mutedText,
    fontSize: 15,
    lineHeight: 21,
  },
  doneChip: {
    backgroundColor: colors.successSoft,
  },
  doneText: {
    color: colors.success,
  },
  footer: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    justifyContent: 'space-between',
    marginTop: spacing.md,
  },
  footerActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  openChip: {
    backgroundColor: colors.amberSoft,
  },
  openText: {
    color: colors.amber,
  },
  statusChip: {
    alignSelf: 'flex-start',
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0,
    textTransform: 'uppercase',
  },
  textBlock: {
    flex: 1,
    gap: spacing.sm,
  },
  title: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '900',
    lineHeight: 24,
  },
  topRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: spacing.md,
  },
});

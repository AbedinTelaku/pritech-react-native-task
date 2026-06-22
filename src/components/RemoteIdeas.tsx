import { Plus, RefreshCcw, Sparkles } from 'lucide-react-native';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from '../theme';
import { RemoteTaskIdea } from '../types/task';
import { IconButton } from './IconButton';

type RemoteIdeasProps = {
  error: string | null;
  ideas: RemoteTaskIdea[];
  isLoading: boolean;
  onAddIdea: (idea: RemoteTaskIdea) => void;
  onReload: () => void;
};

export function RemoteIdeas({ error, ideas, isLoading, onAddIdea, onReload }: RemoteIdeasProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <View style={styles.iconWrap}>
            <Sparkles color={colors.amber} size={18} strokeWidth={2.2} />
          </View>
          <View>
            <Text style={styles.title}>Remote ideas</Text>
            <Text style={styles.caption}>JSONPlaceholder API</Text>
          </View>
        </View>
        <IconButton icon={RefreshCcw} label="Reload task ideas" onPress={onReload} tone="neutral" />
      </View>

      {isLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator color={colors.primary} />
        </View>
      ) : null}

      {!isLoading && error ? <Text style={styles.error}>{error}</Text> : null}

      {!isLoading && !error ? (
        <View style={styles.ideaList}>
          {ideas.map((idea) => (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Add remote idea ${idea.title}`}
              key={idea.id}
              onPress={() => onAddIdea(idea)}
              style={({ pressed }) => [styles.ideaButton, pressed && styles.pressedIdea]}
            >
              <Text numberOfLines={2} style={styles.ideaText}>
                {idea.title}
              </Text>
              <View style={styles.plusWrap}>
                <Plus color={colors.primaryDark} size={16} strokeWidth={2.4} />
              </View>
            </Pressable>
          ))}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  caption: {
    color: colors.mutedText,
    fontSize: 12,
    fontWeight: '600',
    marginTop: spacing.xs,
  },
  container: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1,
    padding: spacing.xl,
    shadowColor: colors.shadow,
    shadowOffset: { height: 6, width: 0 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
  },
  error: {
    color: colors.danger,
    fontSize: 14,
    lineHeight: 20,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  iconWrap: {
    alignItems: 'center',
    backgroundColor: colors.amberSoft,
    borderRadius: radius.md,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  ideaButton: {
    alignItems: 'center',
    backgroundColor: colors.background,
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.md,
    justifyContent: 'space-between',
    minHeight: 56,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  ideaList: {
    gap: spacing.sm,
  },
  ideaText: {
    color: colors.text,
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 19,
  },
  loader: {
    alignItems: 'center',
    minHeight: 60,
    justifyContent: 'center',
  },
  plusWrap: {
    alignItems: 'center',
    backgroundColor: colors.primarySoft,
    borderRadius: radius.sm,
    height: 30,
    justifyContent: 'center',
    width: 30,
  },
  pressedIdea: {
    opacity: 0.72,
  },
  title: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
  },
  titleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
  },
});

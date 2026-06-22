import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from '../theme';
import { TaskStatusFilter } from '../types/task';

const filters: Array<{ label: string; value: TaskStatusFilter }> = [
  { label: 'All', value: 'all' },
  { label: 'Open', value: 'active' },
  { label: 'Done', value: 'completed' },
];

type FilterTabsProps = {
  onChange: (value: TaskStatusFilter) => void;
  value: TaskStatusFilter;
};

export function FilterTabs({ onChange, value }: FilterTabsProps) {
  return (
    <View accessibilityRole="tablist" style={styles.container}>
      {filters.map((filter) => {
        const isSelected = filter.value === value;

        return (
          <Pressable
            accessibilityRole="tab"
            accessibilityState={{ selected: isSelected }}
            key={filter.value}
            onPress={() => onChange(filter.value)}
            style={({ pressed }) => [
              styles.tab,
              isSelected && styles.selectedTab,
              pressed && styles.pressedTab,
            ]}
          >
            <Text style={[styles.tabText, isSelected && styles.selectedTabText]}>{filter.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surfaceMuted,
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.xs,
    padding: spacing.xs,
  },
  pressedTab: {
    opacity: 0.72,
  },
  selectedTab: {
    backgroundColor: colors.surface,
    shadowColor: colors.shadow,
    shadowOffset: { height: 2, width: 0 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  selectedTabText: {
    color: colors.primaryDark,
  },
  tab: {
    alignItems: 'center',
    borderRadius: radius.sm,
    flex: 1,
    minHeight: 36,
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },
  tabText: {
    color: colors.mutedText,
    fontSize: 14,
    fontWeight: '700',
  },
});

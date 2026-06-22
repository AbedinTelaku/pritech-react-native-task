import { ComponentType } from 'react';
import {
  ActivityIndicator,
  Pressable,
  PressableProps,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';

import { colors, radius, spacing } from '../theme';

type IconComponent = ComponentType<{
  color?: string;
  size?: number;
  strokeWidth?: number;
}>;

type ButtonVariant = 'danger' | 'ghost' | 'primary' | 'secondary';
type ButtonSize = 'default' | 'small';

type AppButtonProps = PressableProps & {
  icon?: IconComponent;
  isLoading?: boolean;
  label: string;
  loadingLabel?: string;
  size?: ButtonSize;
  style?: StyleProp<ViewStyle>;
  variant?: ButtonVariant;
};

const variantStyles = {
  danger: {
    background: colors.dangerSoft,
    border: colors.dangerSoft,
    text: colors.danger,
  },
  ghost: {
    background: 'transparent',
    border: colors.border,
    text: colors.primaryDark,
  },
  primary: {
    background: colors.primary,
    border: colors.primary,
    text: colors.surface,
  },
  secondary: {
    background: colors.surfaceMuted,
    border: colors.border,
    text: colors.text,
  },
};

export function AppButton({
  disabled,
  icon: Icon,
  isLoading = false,
  label,
  loadingLabel,
  size = 'default',
  style,
  variant = 'primary',
  ...pressableProps
}: AppButtonProps) {
  const palette = variantStyles[variant];
  const iconSize = size === 'small' ? 16 : 18;
  const isDisabled = disabled || isLoading;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.button,
        size === 'small' && styles.smallButton,
        {
          backgroundColor: palette.background,
          borderColor: palette.border,
          opacity: isDisabled ? 0.56 : pressed ? 0.78 : 1,
        },
        style,
      ]}
      {...pressableProps}
    >
      <View style={styles.content}>
        {isLoading ? (
          <ActivityIndicator color={palette.text} size="small" />
        ) : Icon ? (
          <Icon color={palette.text} size={iconSize} strokeWidth={2.4} />
        ) : null}
        <Text style={[styles.label, size === 'small' && styles.smallLabel, { color: palette.text }]}>
          {isLoading && loadingLabel ? loadingLabel : label}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    borderRadius: radius.md,
    borderWidth: 1,
    minHeight: 48,
    paddingHorizontal: spacing.lg,
    justifyContent: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { height: 2, width: 0 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
  },
  content: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
    justifyContent: 'center',
  },
  label: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0,
  },
  smallButton: {
    minHeight: 36,
    paddingHorizontal: spacing.lg,
  },
  smallLabel: {
    fontSize: 14,
  },
});

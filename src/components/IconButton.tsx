import { ComponentType } from 'react';
import { Pressable, PressableProps, StyleSheet } from 'react-native';

import { colors, radius } from '../theme';

type IconComponent = ComponentType<{
  color?: string;
  size?: number;
  strokeWidth?: number;
}>;

type IconButtonTone = 'danger' | 'neutral' | 'primary';

type IconButtonProps = PressableProps & {
  icon: IconComponent;
  label: string;
  tone?: IconButtonTone;
};

const toneStyles = {
  danger: {
    background: colors.dangerSoft,
    color: colors.danger,
  },
  neutral: {
    background: colors.surfaceMuted,
    color: colors.mutedText,
  },
  primary: {
    background: colors.primarySoft,
    color: colors.primaryDark,
  },
};

export function IconButton({ disabled, icon: Icon, label, tone = 'neutral', ...pressableProps }: IconButtonProps) {
  const palette = toneStyles[tone];

  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      disabled={disabled}
      hitSlop={8}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: palette.background,
          opacity: disabled ? 0.45 : pressed ? 0.7 : 1,
        },
      ]}
      {...pressableProps}
    >
      <Icon color={palette.color} size={20} strokeWidth={2.4} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    borderColor: 'rgba(18, 32, 50, 0.06)',
    borderWidth: 1,
    borderRadius: radius.md,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
});

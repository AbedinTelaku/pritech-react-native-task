import { CheckCircle2, Info, TriangleAlert } from 'lucide-react-native';
import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from '../theme';

export type FeedbackToastMessage = {
  id: number;
  message: string;
  tone: 'error' | 'info' | 'success';
};

type FeedbackToastProps = {
  feedback: FeedbackToastMessage | null;
  onDismiss: () => void;
};

const toneConfig = {
  error: {
    background: colors.danger,
    icon: TriangleAlert,
  },
  info: {
    background: colors.blue,
    icon: Info,
  },
  success: {
    background: colors.success,
    icon: CheckCircle2,
  },
};

export function FeedbackToast({ feedback, onDismiss }: FeedbackToastProps) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(14)).current;

  useEffect(() => {
    if (!feedback) {
      return;
    }

    opacity.setValue(0);
    translateY.setValue(14);

    Animated.parallel([
      Animated.timing(opacity, {
        duration: 180,
        toValue: 1,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        duration: 180,
        toValue: 0,
        useNativeDriver: true,
      }),
    ]).start();

    const timeout = setTimeout(() => {
      Animated.parallel([
        Animated.timing(opacity, {
          duration: 180,
          toValue: 0,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          duration: 180,
          toValue: 14,
          useNativeDriver: true,
        }),
      ]).start(({ finished }) => {
        if (finished) {
          onDismiss();
        }
      });
    }, 2400);

    return () => clearTimeout(timeout);
  }, [feedback, onDismiss, opacity, translateY]);

  if (!feedback) {
    return null;
  }

  const config = toneConfig[feedback.tone];
  const Icon = config.icon;

  return (
    <View pointerEvents="none" style={styles.wrap}>
      <Animated.View
        style={[
          styles.toast,
          {
            backgroundColor: config.background,
            opacity,
            transform: [{ translateY }],
          },
        ]}
      >
        <Icon color={colors.surface} size={19} strokeWidth={2.4} />
        <Text style={styles.message}>{feedback.message}</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  message: {
    color: colors.surface,
    flex: 1,
    fontSize: 14,
    fontWeight: '800',
    lineHeight: 20,
  },
  toast: {
    alignItems: 'center',
    borderRadius: radius.md,
    flexDirection: 'row',
    gap: spacing.sm,
    maxWidth: 520,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    shadowColor: colors.shadow,
    shadowOffset: { height: 10, width: 0 },
    shadowOpacity: 0.18,
    shadowRadius: 20,
    width: '100%',
  },
  wrap: {
    bottom: spacing.lg,
    left: spacing.lg,
    position: 'absolute',
    right: spacing.lg,
    zIndex: 20,
  },
});

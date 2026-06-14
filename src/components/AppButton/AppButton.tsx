import React, { useMemo } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { AppText } from '../AppText/AppText';
import { colors, fontSize, radius, shadow, spacing, windowWidth } from '~utils';

type Variant = 'primary' | 'accent' | 'outline';

type Props = {
  isLoading?: boolean;
  title: string;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  disabled?: boolean;
  variant?: Variant;
  leftIcon?: React.ReactNode;
};

export const AppButton: React.FC<Props> = ({
  disabled = false,
  isLoading,
  title,
  style,
  onPress,
  variant = 'primary',
  leftIcon,
}) => {
  const { bg, textColor, borderColor } = useMemo(() => {
    if (disabled) {
      return {
        bg: colors.appGray,
        textColor: colors.white,
        borderColor: colors.appGray,
      };
    }
    if (variant === 'accent') {
      return {
        bg: colors.accent,
        textColor: colors.appBlack,
        borderColor: colors.accent,
      };
    }
    if (variant === 'outline') {
      return {
        bg: 'transparent',
        textColor: colors.textPrimary,
        borderColor: colors.border,
      };
    }
    return {
      bg: colors.primary,
      textColor: colors.white,
      borderColor: colors.primary,
    };
  }, [disabled, variant]);

  const handlePress = () => {
    if (isLoading) return;
    onPress?.();
  };

  return (
    <Pressable
      disabled={disabled || isLoading}
      onPress={handlePress}
      style={({ pressed }) => [
        styles.container,
        variant !== 'outline' && !disabled ? shadow.sm : null,
        {
          backgroundColor: bg,
          borderColor,
          opacity: pressed ? 0.85 : 1,
          transform: [{ scale: pressed ? 0.99 : 1 }],
        },
        style,
      ]}>
      {isLoading ? (
        <ActivityIndicator size="small" color={textColor} />
      ) : (
        <View style={styles.content}>
          {leftIcon ? <View style={styles.icon}>{leftIcon}</View> : null}
          <AppText semibold style={[styles.title, { color: textColor }]}>
            {title}
          </AppText>
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 54,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    width: windowWidth - 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: { marginRight: spacing.sm },
  title: { fontSize: fontSize.lg, letterSpacing: 0.2 },
});

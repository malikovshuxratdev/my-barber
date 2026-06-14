import React from 'react';
import { StyleProp, Text, TextProps, TextStyle } from 'react-native';
import { FONT_TYPES } from '~assets/fonts/types';
import { colors } from '~utils';

type Props = TextProps & {
  bold?: boolean;
  semibold?: boolean;
  medium?: boolean;
  /** Shrift o'lchami (px). */
  size?: number;
  /** Matn rangi. */
  color?: string;
  /** Markazga tekislash. */
  center?: boolean;
};

export const AppText: React.FC<Props> = ({
  bold,
  medium = true,
  semibold,
  size,
  color,
  center,
  style,
  ...otherProps
}) => {
  const fontFamily = bold
    ? FONT_TYPES.BOLD
    : semibold
      ? FONT_TYPES.SEMIBOLD
      : medium
        ? FONT_TYPES.MEDIUM
        : FONT_TYPES.MEDIUM;

  const computed: StyleProp<TextStyle> = {
    fontFamily,
    color: color ?? colors.textPrimary,
    ...(size ? { fontSize: size } : {}),
    ...(center ? { textAlign: 'center' } : {}),
  };

  return <Text style={[computed, style]} {...otherProps} />;
};

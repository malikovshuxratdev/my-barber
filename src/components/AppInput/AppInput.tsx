import React, { useCallback, useRef, useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  Pressable,
  StyleProp,
  StyleSheet,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from 'react-native';
import { FONT_TYPES } from '~assets/fonts/types';
import ClosedEye from '~assets/images/eye-closed.png';
import OpenedEye from '~assets/images/eye-opened.png';
import FlagIcon from '~assets/images/uzb-flag.png';
import { colors, fontSize, radius, spacing } from '~utils';
import { AppText } from '../AppText';
import { Entypo } from '@expo/vector-icons';

type Props = TextInputProps & {
  style?: StyleProp<ViewStyle>;
  rightIcon?: ImageSourcePropType;
  leftIcon?: string;
  placeholder: string;
  isPhoneNumber?: boolean;
  inputStyles?: StyleProp<ViewStyle>;
  onRightPress?: () => void;
  isSecure?: boolean;
};

export const AppInput: React.FC<Props> = ({
  rightIcon,
  style,
  placeholder,
  isPhoneNumber,
  inputStyles,
  onRightPress,
  isSecure,
  leftIcon,
  ...otherProps
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<TextInput>(null);

  const handleVisibility = useCallback(() => {
    setIsVisible((prev) => !prev);
  }, []);

  const handleFocus = useCallback(() => setIsFocused(true), []);
  const handleBlur = useCallback(() => setIsFocused(false), []);

  return (
    <View
      style={[
        styles.container,
        style,
        {
          borderColor: isFocused ? colors.accent : colors.border,
          backgroundColor: isFocused ? colors.white : colors.surfaceMuted,
        },
        { justifyContent: isPhoneNumber ? 'flex-start' : 'space-between' },
      ]}>
      {isPhoneNumber ? (
        <View style={styles.flagContainer}>
          <Image source={FlagIcon} />
          <AppText style={{ fontSize: fontSize.md }}> +998</AppText>
        </View>
      ) : null}
      {leftIcon ? (
        <Entypo
          size={22}
          color={isFocused ? colors.accent : colors.iconGray}
          name={leftIcon as 'magnifying-glass'}
        />
      ) : null}
      <TextInput
        ref={inputRef}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        verticalAlign="middle"
        style={[inputStyles, styles.input]}
        secureTextEntry={isSecure && !isVisible}
        onFocus={handleFocus}
        onBlur={handleBlur}
        {...otherProps}
      />

      {isSecure ? (
        <Pressable onPress={handleVisibility} hitSlop={10}>
          <Image source={isVisible ? OpenedEye : ClosedEye} />
        </Pressable>
      ) : null}

      {rightIcon ? (
        <Pressable onPress={onRightPress}>
          <Image source={rightIcon} />
        </Pressable>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 54,
    borderWidth: 1.5,
    borderRadius: radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  flagContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    alignSelf: 'center',
    marginRight: spacing.md,
  },
  input: {
    width: '90%',
    height: '100%',
    fontSize: fontSize.md,
    color: colors.textPrimary,
    fontFamily: FONT_TYPES.MEDIUM,
  },
});

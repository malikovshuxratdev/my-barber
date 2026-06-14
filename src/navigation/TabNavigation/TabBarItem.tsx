import React, { NamedExoticComponent, ReactElement, memo } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { ActiveIconProps } from '~shared/types/icon';
import { colors, radius, spacing } from '~utils';

interface Props {
  active: boolean;
  count?: number;
  icon: NamedExoticComponent<ActiveIconProps>;
  onPress: () => void;
}

export const TabsBarItem = memo(function TabsBarItem({
  active,
  icon,
  onPress,
}: Props): ReactElement {
  const Icon = icon;

  return (
    <TouchableOpacity
      onPress={onPress}
      style={styles.root}
      activeOpacity={0.7}
      hitSlop={15}>
      <View style={[styles.pill, active && styles.pillActive]}>
        <Icon active={active} activeColor={colors.appBlack} />
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  root: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  pill: {
    width: 56,
    height: 44,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },
  pillActive: {
    backgroundColor: colors.accentSoft,
  },
});

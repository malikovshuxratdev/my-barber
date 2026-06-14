import React, { useCallback } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { GoBackIcon } from '~assets/icons';
import { useTypedNavigation } from '~shared';
import { colors, radius } from '~utils';

export const AppHeader: React.FC = () => {
  const { goBack } = useTypedNavigation();

  const handleGoBack = useCallback(() => {
    goBack();
  }, []);

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={handleGoBack}
      style={styles.container}>
      <GoBackIcon style={styles.icon} stroke={colors.appBlack} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    zIndex: 1,
    width: 44,
    height: 44,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  icon: {
    transform: [{ rotate: '180deg' }],
  },
});

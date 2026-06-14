import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Toast, {
  ToastConfig,
  ToastConfigParams,
} from 'react-native-toast-message';
import { CloseIcon } from '~assets/icons';
import { colors, windowWidth } from '~utils';

export const toastConfig: ToastConfig = {
  failIcon: ({ text1 }: ToastConfigParams<any>) => (
    <View style={[styles.root, styles.rootFail]}>
      <View style={styles.left}>
        <Text style={[styles.title, styles.titleFail]}>{text1}</Text>
      </View>
      <Pressable onPress={() => Toast.hide()}>
        <CloseIcon color={colors.appRed} />
      </Pressable>
    </View>
  ),
  infoIcon: ({ text1 }: ToastConfigParams<any>) => (
    <View style={[styles.root, styles.rootInfo]}>
      <View style={styles.left}>
        <Text style={[styles.title, styles.titleInfo]}>{text1}</Text>
      </View>
      <Pressable onPress={() => Toast.hide()}>
        <CloseIcon color={colors.iconGray} />
      </Pressable>
    </View>
  ),
  successIcon: ({ text1 }: ToastConfigParams<any>) => (
    <View style={styles.root}>
      <View style={styles.left}>
        <Text style={styles.title}>{text1}</Text>
      </View>
      <Pressable onPress={() => Toast.hide()}>
        <CloseIcon color={colors.appGreen} />
      </Pressable>
    </View>
  ),
};

const styles = StyleSheet.create({
  left: {
    alignItems: 'center',
    flexDirection: 'row',
    flexShrink: 1,
    gap: 12,
    width: '80%',
  },
  root: {
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    width: windowWidth - 32,
  },
  rootFail: {
    backgroundColor: colors.appRed,
  },
  rootInfo: {
    backgroundColor: colors.lightGray,
  },
  title: {
    color: colors.appGreen,
    fontSize: 16,
    fontWeight: '500',
  },
  titleFail: {
    color: colors.white,
  },
  titleInfo: {
    color: colors.iconGray,
  },
});

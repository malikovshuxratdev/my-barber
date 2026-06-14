import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import React, { useCallback, useEffect } from 'react';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { CalendarIcon, HomeIcon, ProfileIcon } from '~assets/icons';
import { Routes, RoutesType } from '../navigationRoutes';
import { TABS_BAR_HEIGHT, colors, radius, shadow } from '~utils';
import { TabsBarItem } from './TabBarItem';

const RoutesWithTabBar: RoutesType[] = [
  Routes.dashboardScreen,
  Routes.profileScreen,
  Routes.bookedHistoryScreen,
];

function AppTabsBarContent({ navigation, state }: BottomTabBarProps) {
  const currentRoute = state.routeNames[state.index] as RoutesType;
  const isNeedToShow = RoutesWithTabBar.includes(currentRoute);
  const insets = useSafeAreaInsets();
  const bottomPad = (insets.bottom || 12) + 6;

  const heightAnimated = useSharedValue(TABS_BAR_HEIGHT);

  const handlePress = useCallback(
    (route: string) => () => navigation.navigate(route),
    [navigation],
  );

  const animatedStyle = useAnimatedStyle(() => {
    return {
      maxHeight: heightAnimated.value,
    };
  }, []);

  useEffect(() => {
    heightAnimated.value = withTiming(
      isNeedToShow ? TABS_BAR_HEIGHT + bottomPad : 0,
    );
  }, [isNeedToShow, heightAnimated, bottomPad]);

  return (
    <Animated.View
      style={[styles.root, { paddingBottom: bottomPad }, animatedStyle]}>
      <TabsBarItem
        icon={CalendarIcon}
        onPress={handlePress(Routes.bookedHistoryScreen)}
        active={currentRoute === Routes.bookedHistoryScreen}
      />

      <TabsBarItem
        icon={HomeIcon}
        onPress={handlePress(Routes.dashboardScreen)}
        active={currentRoute === Routes.dashboardScreen}
      />

      <TabsBarItem
        icon={ProfileIcon}
        onPress={handlePress(Routes.profileScreen)}
        active={currentRoute === Routes.profileScreen}
      />
    </Animated.View>
  );
}

export const renderClientTabsBarContent = (props: BottomTabBarProps) => (
  <AppTabsBarContent {...props} />
);

const styles = StyleSheet.create({
  root: {
    alignItems: 'center',
    backgroundColor: colors.white,
    borderTopLeftRadius: radius.xxl,
    borderTopRightRadius: radius.xxl,
    flexDirection: 'row',
    justifyContent: 'space-around',
    overflow: 'hidden',
    paddingTop: 12,
    ...shadow.lg,
  },
});

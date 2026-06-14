import React from 'react';
import ContentLoader, { Rect } from 'react-content-loader/native';
import { StyleSheet, View } from 'react-native';
import { colors, windowWidth } from '~utils';

export const SelectDateLoader: React.FC = () => (
  <View style={styles.loaderContainer}>
    {/* A single loader for the entire DayList */}
    <ContentLoader
      speed={2}
      backgroundColor={colors.lightGray}
      foregroundColor={colors.appGray}
      style={styles.loaderItem}>
      {/* Single wide loader to represent the DayList */}
      <Rect x="0" y="10" rx="6" ry="6" width={windowWidth - 70} height="30" />
    </ContentLoader>
  </View>
);

const styles = StyleSheet.create({
  loaderContainer: {
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: 10,
    marginHorizontal: 8,
  },
  loaderItem: {
    borderRadius: 8,
    width: windowWidth, // Full width for the loader
    height: 70, // Height of the loader
  },
});

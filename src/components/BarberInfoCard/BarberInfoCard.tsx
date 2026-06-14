import React from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { Shadow } from 'react-native-shadow-2';
import { ProfileIcon } from '~assets/icons';
import { AppText } from '../AppText/AppText';
import { Barbers } from '~shared';
import { colors, fontSize, radius, spacing, windowHeight, windowWidth } from '~utils';

type Props = {
  item: Barbers;
  handleCardPress: (item: Barbers) => void;
};

export const BarberInfoCard: React.FC<Props> = ({ item, handleCardPress }) => {
  return (
    <View style={styles.cardContainer}>
      <Shadow distance={10} startColor="rgba(28,29,34,0.06)">
        <View style={styles.cardInner}>
          {item.images ? (
            <Image source={{ uri: item.images[0] }} style={styles.cardImage} />
          ) : (
            <View
              style={[
                styles.cardImage,
                { justifyContent: 'center', alignItems: 'center' },
              ]}>
              <ProfileIcon size={70} />
            </View>
          )}
          <View style={styles.buttonJustify}>
            <View style={styles.cardJustify}>
              <View style={styles.cardOpenRow}>
                <AppText
                  semibold
                  style={styles.cardOpen}
                  color={colors.accent}>
                  {item.working_hours ? item.working_hours : 'Faol emas'}
                </AppText>
              </View>
              <AppText semibold style={styles.cardName} numberOfLines={1}>
                {item.full_name}
              </AppText>
              <View style={styles.rating}>
                <AppText style={styles.ratingText} numberOfLines={1}>
                  {item.location}
                </AppText>
              </View>
            </View>
            <Pressable
              style={styles.bookNow}
              onPress={() => handleCardPress(item)}>
              <AppText semibold color={colors.appBlack}>
                Bron qilish
              </AppText>
            </Pressable>
          </View>
        </View>
      </Shadow>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    marginRight: spacing.lg,
    width: windowWidth / 2.2,
    height: windowHeight / 3,
  },
  cardInner: {
    borderRadius: radius.lg,
    width: windowWidth / 2.3,
    height: windowHeight / 3,
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  cardImage: {
    height: '50%',
    resizeMode: 'cover',
  },
  cardOpenRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: colors.accentSoft,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.pill,
    marginBottom: spacing.xs,
  },
  cardOpen: {
    fontSize: fontSize.xs,
  },
  cardName: {
    fontSize: fontSize.md,
    color: colors.textPrimary,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginTop: 2,
  },
  ratingText: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
  bookNow: {
    paddingVertical: spacing.sm + 2,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
    marginHorizontal: spacing.sm,
  },
  buttonJustify: {
    flex: 1,
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
  },
  cardJustify: {
    paddingHorizontal: spacing.sm,
  },
});

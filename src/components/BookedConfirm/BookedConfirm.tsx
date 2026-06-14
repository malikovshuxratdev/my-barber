import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Modal from 'react-native-modal';
import { GoBackIcon } from '~assets/icons';
import { colors } from '~utils';
import { AppText } from '../AppText/AppText';

interface Props {
  isVisible: boolean;
  onPress?: () => void;
  handleSubmit: () => void;
  person?: number;
  service: any;
  address: string;
  date: string;
  time: string;
  total: number;
}

export const BookedConfirm: React.FC<Props> = ({
  isVisible,
  onPress,
  handleSubmit,
  person,
  service,
  address,
  date,
  time,
  total,
}) => {
  return (
    <Modal isVisible={isVisible}>
      <View style={styles.modalBody}>
        <TouchableOpacity activeOpacity={0.7} onPress={handleSubmit}>
          <GoBackIcon style={styles.icon} stroke={colors.appBlack} />
        </TouchableOpacity>
        <View style={styles.confirmTopDiv}>
          <View style={styles.textCenter}>
            <AppText style={styles.leftGrayText}>Xizmat</AppText>
            <AppText style={styles.rightBlackText}>{service}</AppText>
          </View>
          {/* <View style={styles.textCenter}>
            <AppText style={styles.leftGrayText}>Quantity</AppText>
            <AppText style={styles.rightBlackText}>{person} person</AppText>
          </View> */}
          <View style={styles.textCenter}>
            <AppText style={styles.leftGrayText}>Manzil</AppText>
            <AppText style={styles.rightBlackText}>{address}</AppText>
          </View>
          <View style={styles.textCenter}>
            <AppText style={styles.leftGrayText}>Buyurtma sanasi</AppText>
            <AppText style={styles.rightBlackText}>{date}</AppText>
          </View>
          <View style={styles.textCenter}>
            <AppText style={styles.leftGrayText}>Buyurtma vaqti</AppText>
            <AppText style={styles.rightBlackText}>{time}</AppText>
          </View>
        </View>
        <View style={styles.confirmBottomDiv}>
          <View style={styles.totalStyle}>
            <AppText style={styles.totalText}>Umumiy</AppText>
            <AppText style={styles.totalSum}>{total} so'm</AppText>
          </View>
        </View>
        <View style={styles.confirmButtonDiv}>
          <TouchableOpacity style={styles.confirmButton} onPress={handleSubmit}>
            <Text style={styles.confirmText}>Tasdiqlash</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalBody: {
    width: '100%',
    borderRadius: 8,
    backgroundColor: colors.white,
    flexDirection: 'column',
    padding: 10,
    justifyContent: 'center',
  },
  confirmTopDiv: {
    flexDirection: 'column',
    borderBottomColor: colors.appGray,
    borderBottomWidth: 1,
    gap: 20,
    paddingHorizontal: 10,
    paddingBottom: 24,
  },
  textCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leftGrayText: {
    fontSize: 14,
    color: colors.appGray,
  },
  rightBlackText: {
    fontSize: 16,
    fontWeight: '400',
    color: colors.appBlack,
  },
  confirmBottomDiv: {
    marginTop: 24,
    paddingHorizontal: 10,
  },
  totalStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  totalText: {
    fontSize: 16,
    fontWeight: '400',
    color: colors.appGray,
  },
  totalSum: {
    fontSize: 18,
    fontWeight: '500',
    color: colors.appBlack,
  },
  confirmButtonDiv: {
    marginTop: 100,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  confirmButton: {
    width: '90%',
    height: 52,
    borderRadius: 8,
    backgroundColor: colors.appBlack,
    textAlign: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmText: {
    color: colors.white,
    fontSize: 20,
    fontWeight: '700',
  },
  icon: {
    transform: [{ rotate: '180deg' }],
    marginBottom: 20,
  },
});

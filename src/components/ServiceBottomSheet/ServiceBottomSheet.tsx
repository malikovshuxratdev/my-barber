import React, { useCallback, useState } from 'react';
import { FlatList, StyleSheet, TouchableOpacity, View } from 'react-native';
import Modal from 'react-native-modal';
import { AppText } from '../AppText';
import Checkbox from 'expo-checkbox';
import { checkValueExists, colors, serviceMockData, updateArray } from '~utils';
import { serviceAddData, useAppDispatch, useBarberGetMeService } from '~store';
import { Service } from '~shared';

interface Props {
  isVisible: boolean;
  setIsVisible: React.Dispatch<React.SetStateAction<boolean>>;
}

export const ServiceData: React.FC<Props> = ({ isVisible, setIsVisible }) => {
  const barberServices = useBarberGetMeService();
  const [checkedItems, setCheckedItems] = useState<Service[]>(
    barberServices || [],
  );
  const dispatch = useAppDispatch();

  const handleConfirm = useCallback(() => {
    const selectedServices = serviceMockData
      .filter((_, index) => checkedItems[index])
      .map(item => ({
        name: item.name,
        price: item.price,
      }));

    dispatch(serviceAddData(selectedServices));
    setIsVisible(false);
  }, [dispatch, checkedItems, setIsVisible]);

  const handleCheckboxToggle = (obj: Service) => {
    setCheckedItems(prev => {
      const updated = updateArray([...prev], obj, 'name');
      return updated;
    });
  };

  const renderItem = ({ item }: { item: { name: string; price: number } }) => {
    const isChecked = checkValueExists(checkedItems, 'name', item.name);
    const isDisabled = barberServices?.some(
      service => service.name === item.name,
    );

    return (
      <View style={styles.contentContainer}>
        <Checkbox
          style={styles.checkbox}
          value={isChecked}
          onValueChange={() => handleCheckboxToggle(item)}
          color={isChecked ? colors.appBlack : undefined}
          disabled={isDisabled}
        />
        <AppText style={styles.renderTitle}>{item.name}</AppText>
      </View>
    );
  };

  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={() => setIsVisible(false)}
      style={styles.modal}>
      <View style={styles.modalContainer}>
        <View style={styles.header}>
          <AppText style={styles.headerTitle}>Service tanlang</AppText>
        </View>
        <FlatList
          data={serviceMockData}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          keyExtractor={(_, index) => index.toString()}
        />
        <View style={styles.confirmButtonDiv}>
          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.confirmButton}
            onPress={handleConfirm}>
            <AppText style={styles.confirmText}>Tasdiqlash</AppText>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modal: {
    margin: 0,
    justifyContent: 'flex-end',
  },
  modalContainer: {
    width: '100%',
    borderRadius: 8,
    backgroundColor: colors.white,
    padding: 10,
    maxHeight: '90%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    flex: 1,
    textAlign: 'center',
  },
  contentContainer: {
    marginTop: 10,
    paddingHorizontal: 5,
    paddingVertical: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  renderTitle: {
    fontSize: 18,
    fontWeight: '500',
    marginLeft: 20,
  },
  confirmButtonDiv: {
    marginTop: 20,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  confirmButton: {
    width: '90%',
    height: 50,
    borderRadius: 8,
    backgroundColor: colors.appBlack,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmText: {
    color: colors.white,
    fontSize: 20,
    fontWeight: '700',
  },
  checkbox: {
    margin: 8,
  },
});

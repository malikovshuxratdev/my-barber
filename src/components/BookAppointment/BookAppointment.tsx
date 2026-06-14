import React, { useCallback, useEffect, useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import moment from 'moment';
import { GoBackIcon } from '~assets/icons';
import {
  AppButton,
  AppText,
  BookedConfirm,
  SelectDateComponent,
  SelectService,
  SelectTime,
} from '~components';
import { OrderData, useGenerateTimeSlots, useTypedNavigation } from '~shared';
import {
  getBarberDate,
  getBarberDateData,
  useAppDispatch,
  useBarbersId,
  clientOrder,
} from '~store';
import { SafeAreaTemplate } from '~templates';
import { colors } from '~utils';
import { isSameDay } from 'date-fns';

interface Option {
  label: string;
  value: string;
  price: string;
}

export const BookAppointment: React.FC = () => {
  const { goBack } = useTypedNavigation();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectDate, setSelectDate] = useState<string>(moment().toISOString());
  const [selected, setSelected] = useState<string[]>([]);
  const [selectTime, setSelectTime] = useState<string>('');
  const barberId = useBarbersId();
  const barberEmptyDate = getBarberDateData();
  const dispatch = useAppDispatch();
  const [services, setServices] = useState<Option[]>([]);

  const formattedDate = moment(selectDate).format('ddd, D MMMM YYYY');

  function calculateSelectedTotalPrice(
    data: Option[],
    selected: string[],
  ): number {
    return data
      .filter(data => selected.includes(data.value))
      .reduce((total, data) => total + parseInt(data.price), 0);
  }

  const getSelectedServices = (data: Option[], selected: string[]): string => {
    return data
      .filter(option => selected.includes(option.value))
      .map(option => option.label)
      .join(', ');
  };

  const disabledTimes = barberEmptyDate
    ?.filter(item => isSameDay(new Date(item.timestamp), new Date(selectDate)))
    .map(item => moment.utc(item.timestamp).format('HH:mm'));

  useEffect(() => {
    if (barberEmptyDate) {
      console.log('Data loaded and ready');
    }
  }, [barberEmptyDate]);

  const availableTimes = barberId?.working_hours
    ? useGenerateTimeSlots(
        barberId.working_hours.split('-')[0],
        barberId.working_hours.split('-')[1],
        60,
        disabledTimes,
        selectDate,
      )
    : [];

  const totalPrice = calculateSelectedTotalPrice(services, selected);
  const selectedServices = getSelectedServices(services, selected);

  useEffect(() => {
    if (barberId?.services) {
      const formattedServices: Option[] = barberId.services.map(service => ({
        label: service.name,
        value: service.id,
        price: service.price.toString(),
      }));
      setServices(formattedServices);
    }
  }, [barberId]);

  const handleGoBack = useCallback(() => {
    goBack();
  }, [goBack]);

  const handleSelectDate = (date: string) => {
    setSelectDate(date);
    setSelectTime('');

    if (barberId?.id) {
      dispatch(getBarberDate({ date, id: barberId?.id }));
    }
  };

  const openModal = () => {
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
  };

  const handleBooked = () => {
    if (!barberId?.id) {
      console.error('Barber ID is not defined');
      return;
    }

    const selectedServiceIds = services
      .filter(service => selected.includes(service.value))
      .map(service => service.value);

    const timestamp = `${moment(selectDate).format(
      'YYYY-MM-DD',
    )} ${selectTime}`;

    const order: OrderData = {
      barber_id: barberId?.id,
      timestamp,
    };
    setModalVisible(false);
    dispatch(clientOrder({ order, service_ids: selectedServiceIds }));
    setSelectTime('');
    setSelected([]);
    setSelectDate('');
  };

  return (
    <SafeAreaTemplate>
      <View style={styles.header}>
        <TouchableOpacity activeOpacity={0.7} onPress={handleGoBack}>
          <GoBackIcon style={styles.icon} stroke={colors.appBlack} />
        </TouchableOpacity>
        <View style={{ flex: 1, justifyContent: 'center' }}>
          <AppText semibold style={styles.headerTitle}>
            Book Appointment
          </AppText>
        </View>
      </View>
      <AppText style={styles.title}>Select Date</AppText>
      <SelectDateComponent
        selectDate={selectDate}
        onSelectDate={handleSelectDate}
      />
      <AppText style={styles.title}>Select Time</AppText>
      <SelectTime
        selectTime={selectTime}
        setSelectTime={setSelectTime}
        data={availableTimes.filter(time => !time.disabled)}
      />
      <AppText style={styles.title}>Service</AppText>
      <SelectService
        selected={selected}
        setSelected={setSelected}
        data={barberId?.services?.length ? services : []}
      />
      <View style={styles.totalWrapper}>
        <AppText style={styles.total}>Total price: {totalPrice} so'm</AppText>
      </View>
      <View style={styles.buttonWrapper}>
        <AppButton title="Next" onPress={openModal} />
      </View>
      <BookedConfirm
        isVisible={modalVisible}
        onPress={closeModal}
        handleSubmit={handleBooked}
        service={selectedServices}
        address={'Uchtepa tumani, Mahorat 23'}
        date={formattedDate}
        time={selectTime}
        total={totalPrice}
      />
    </SafeAreaTemplate>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 30,
  },
  headerTitle: {
    alignSelf: 'center',
    fontSize: 22,
  },
  icon: {
    transform: [{ rotate: '180deg' }],
  },
  title: {
    fontSize: 16,
    marginTop: 15,
    marginBottom: 12,
  },
  buttonWrapper: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  totalWrapper: {
    marginTop: 20,
    alignItems: 'center',
    paddingVertical: 14,
    backgroundColor: colors.white,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  total: {
    fontSize: 18,
    fontWeight: '500',
    color: colors.appBlack,
  },
});

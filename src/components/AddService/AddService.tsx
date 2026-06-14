import {
  StyleSheet,
  TouchableOpacity,
  View,
  TextInput,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import React, { useCallback, useMemo, useState } from 'react';
import { SafeAreaTemplate } from '~templates';
import { GoBackIcon } from '~assets/icons';
import { colors } from '~utils';
import { AddServiceData, useTypedNavigation } from '~shared';
import {
  addServices,
  useAppDispatch,
  useBarberGetMeLoading,
  useBarberGetMeService,
} from '~store';
import { array, number, object, string } from 'yup';
import { FieldArray, Formik } from 'formik';
import { FONT_TYPES } from '~assets/fonts/types';
import { AppText } from '../AppText';
import { AppInput } from '../AppInput';
import { AppButton } from '../AppButton';
import { ServiceData } from '~components/ServiceBottomSheet';

const itemSchema = object().shape({
  name: string().required('Name is required'),
  price: number()
    .required('Price is required')
    .positive('Price must be a positive number'),
});

const validationSchema = object().shape({
  items: array().of(itemSchema).required('At least one item is required'),
});

export const AddService: React.FC = () => {
  const { goBack } = useTypedNavigation();
  const dispatch = useAppDispatch();
  const barberServices = useBarberGetMeService();
  const loading = useBarberGetMeLoading();
  const [isModalVisible, setIsModalVisible] = useState(false);

  const handleGoBack = () => {
    goBack();
  };

  const handleSubmitForm = useCallback(
    (data: { items: AddServiceData[] }) => {
      const body = data.items.map(item => ({
        ...item,
        price: Number(item.price),
      }));
      dispatch(addServices(body));
      handleGoBack();
    },
    [dispatch],
  );

  const handleOpenModal = () => {
    setIsModalVisible(true);
  };

  const initialValues = useMemo(
    () => ({
      items: barberServices?.map(service => ({
        name: service.name,
        price: service.price,
      })),
    }),
    [barberServices],
  );

  return (
    <>
      <SafeAreaTemplate style={{ flex: 1, borderWidth: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity activeOpacity={0.7} onPress={handleGoBack}>
            <GoBackIcon style={styles.icon} stroke={colors.appBlack} />
          </TouchableOpacity>
          <AppText semibold style={styles.headerTitle}>
            Services
          </AppText>
          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.plusButton}
            onPress={handleOpenModal}>
            <AppText medium style={styles.plusText}>
              +
            </AppText>
          </TouchableOpacity>
        </View>
        {loading ? (
          <ActivityIndicator size="large" color={colors.appGray} />
        ) : barberServices?.length ? (
          <Formik
            initialValues={initialValues}
            onSubmit={handleSubmitForm}
            validationSchema={validationSchema}
            enableReinitialize>
            {({ handleChange, handleBlur, handleSubmit, values, dirty }) => (
              <FieldArray name="items">
                {() => (
                  <View style={styles.container}>
                    <ScrollView
                      showsVerticalScrollIndicator={false}
                      style={{ flex: 1 }}>
                      {values.items?.map((item, index) => (
                        <View key={index} style={styles.serviceItem}>
                          <TextInput
                            style={styles.serviceText}
                            value={item.name}
                            editable={false}
                            onChangeText={text =>
                              handleChange(`items.${index}.name`)(text)
                            }
                            onBlur={() => handleBlur(`items.${index}.name`)}
                          />
                          <AppInput
                            style={styles.input}
                            placeholder="Price"
                            onChangeText={text =>
                              handleChange(`items.${index}.price`)(text)
                            }
                            onBlur={() => handleBlur(`items.${index}.price`)}
                            keyboardType="numeric"
                            value={item.price.toString()}
                          />
                          <TouchableOpacity
                            activeOpacity={0.8}
                            style={styles.deleteButton}>
                            <AppText
                              style={{
                                fontSize: 16,
                                fontFamily: FONT_TYPES.MEDIUM,
                              }}>
                              -
                            </AppText>
                          </TouchableOpacity>
                        </View>
                      ))}
                    </ScrollView>
                    <AppButton
                      title="Tasdiqlash"
                      onPress={handleSubmit}
                      disabled={!dirty}
                    />
                  </View>
                )}
              </FieldArray>
            )}
          </Formik>
        ) : (
          <View style={styles.container}>
            <AppText style={styles.emptyText}>Service qo'shing</AppText>
          </View>
        )}
        <ServiceData
          isVisible={isModalVisible}
          setIsVisible={setIsModalVisible}
        />
      </SafeAreaTemplate>
    </>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 22,
  },
  icon: {
    transform: [{ rotate: '180deg' }],
  },
  container: {
    flex: 1,
    justifyContent: 'space-between',
  },
  serviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    // justifyContent: 'space-evenly',
    marginBottom: 15,
  },
  serviceText: {
    marginLeft: 10,
    fontSize: 16,
    fontFamily: FONT_TYPES.MEDIUM,
  },
  input: {
    width: '40%',
    marginBottom: 0,
    marginLeft: 'auto',
    marginRight: 15,
  },
  emptyText: {
    fontSize: 16,
    fontFamily: FONT_TYPES.MEDIUM,
    color: colors.appBlack,
    textAlign: 'center',
    marginTop: 10,
  },
  plusButton: {
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 10,
  },
  plusText: {
    fontSize: 25,
    color: colors.appBlack,
  },
  deleteButton: {
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
});

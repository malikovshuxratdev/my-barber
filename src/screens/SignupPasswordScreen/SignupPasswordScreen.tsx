import { Formik } from 'formik';
import React, { useCallback, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { object, string } from 'yup';
import { AppButton, AppInput, BottomComponent } from '~components';
import { UserTypesEnum } from '~enums';
import { RegisterData, useUserType } from '~shared';
import {
  barberRegister,
  clientRegister,
  useAppDispatch,
  useAppSelector,
  useBarberRegister,
  useClientRegister,
} from '~store';
import { SafeAreaTemplate } from '~templates';
import { colors, sleep } from '~utils';

const validationSchema = object().shape({
  username: string().required('Enter an username'),
  password: string().required('Enter a password'),
});

export const SignupPasswordScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector(
    store => store.barberLogin.loading || store.clientLogin.loading,
  );
  const userType = useUserType();
  const getData =
    userType === UserTypesEnum.Barber
      ? useBarberRegister()
      : useClientRegister();

  const [loading, setLoading] = useState(isLoading);
  const handleSubmitForm = useCallback(
    async (data: RegisterData) => {
      setLoading(true);
      try {
        const completeData = { ...data, ...getData };
        if (userType === UserTypesEnum.Barber) {
          dispatch(barberRegister(completeData));
        } else {
          dispatch(clientRegister(completeData));
        }
      } catch (error) {
        console.error('Error in handleSubmitForm:', error);
      } finally {
        setLoading(false);
      }
    },
    [dispatch, userType, getData],
  );
  return (
    <SafeAreaTemplate isDark>
      <Formik
        initialValues={{
          username: '',
          password: '',
        }}
        onSubmit={handleSubmitForm}
        validationSchema={validationSchema}>
        {({ handleChange, handleBlur, handleSubmit, values }) => (
          <BottomComponent bottomStyles={styles.container}>
            <View>
              <AppInput
                value={values.username.trim()}
                placeholder="Foydalanuvchi nomi"
                textContentType="username"
                onBlur={handleBlur('username')}
                onChangeText={handleChange('username')}
              />
              <AppInput
                isSecure
                placeholder="Parol"
                value={values.password.trim()}
                textContentType="password"
                onBlur={handleBlur('password')}
                onChangeText={handleChange('password')}
              />
            </View>
            <AppButton
              title="Tasdiqlash"
              disabled={false}
              onPress={handleSubmit}
              isLoading={loading}
            />
          </BottomComponent>
        )}
      </Formik>
    </SafeAreaTemplate>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
  },
  textView: {
    marginVertical: '30%',
  },
  title: {
    fontSize: 42,
    color: colors.appBlack,
    alignSelf: 'flex-start',
  },
  description: {
    fontSize: 20,
    color: colors.appBlack,
    alignSelf: 'flex-start',
  },
});

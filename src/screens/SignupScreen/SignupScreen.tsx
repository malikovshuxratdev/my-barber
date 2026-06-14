import { Formik } from 'formik';
import React, { useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import { object, string } from 'yup';
import { AppButton, AppInput, BottomComponent } from '~components';
import { UserTypesEnum } from '~enums';
import { useTypedNavigation, useUserType } from '~shared';
import { getNamePhone, getNamePhoneClinet, useAppDispatch } from '~store';
import { SafeAreaTemplate } from '~templates';
import { colors } from '~utils';

const validationSchema = object().shape({
  first_name: string().required('Enter full name'),
  last_name: string().required('Enter full name'),
  phone: string().required('Enter phone'),
});

interface GetData {
  first_name: string;
  last_name: string;
  phone: string;
}

export const SignupScreen: React.FC = () => {
  const { navigate } = useTypedNavigation<'public'>();
  const dispatch = useAppDispatch();
  const userType = useUserType();

  const handleSignupPassword = useCallback((data: GetData) => {
    if (userType === UserTypesEnum.Barber) {
      dispatch(getNamePhone(data));
    } else {
      dispatch(getNamePhoneClinet(data));
    }
    navigate('singupPasswordScreen');
  }, []);

  return (
    <SafeAreaTemplate isDark>
      <Formik
        onSubmit={handleSignupPassword}
        validationSchema={validationSchema}
        initialValues={{
          first_name: '',
          last_name: '',
          phone: '',
        }}>
        {({ handleChange, handleBlur, handleSubmit, values }) => (
          <BottomComponent bottomStyles={styles.container}>
            <View>
              <AppInput
                placeholder="Ism"
                value={values.first_name}
                onChangeText={handleChange('first_name')}
                onBlur={handleBlur('first_name')}
              />
              <AppInput
                placeholder="Familya"
                onChangeText={handleChange('last_name')}
                value={values.last_name}
                onBlur={handleBlur('last_name')}
              />
              <AppInput
                placeholder="Telefon raqam"
                keyboardType="number-pad"
                value={values.phone}
                onChangeText={handleChange('phone')}
                onBlur={handleBlur('phone')}
              />
            </View>
            <AppButton
              title="Keyingisi"
              onPress={handleSubmit}
              disabled={false}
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

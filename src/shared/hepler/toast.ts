import Toast from 'react-native-toast-message';

interface ToastProps {
  text2?: string;
  title: string;
}

export const toast = {
  fail: (params: ToastProps) => {
    Toast.show({
      text1: params.title,
      text2: params.text2,
      type: 'failIcon',
    });
  },
  info: (params: ToastProps) => {
    Toast.show({
      text1: params.title,
      text2: params.text2,
      type: 'infoIcon',
    });
  },
  success: (params: ToastProps) => {
    Toast.show({
      text1: params.title,
      text2: params.text2,
      type: 'successIcon',
    });
  },
};

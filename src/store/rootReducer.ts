import AsyncStorage from '@react-native-async-storage/async-storage';
import { combineReducers } from '@reduxjs/toolkit';
import { persistReducer } from 'redux-persist';
import {
  addServicesReducer,
  barberAddImagesReducer,
  barberDateSliceReducer,
  barberGetMeSliceReducer,
  barberLoginReducer,
  barbersDataSliceReducer,
  barberUpdateReducer,
  clientAvatarUpdateReducer,
  clientGetMeSliceReducer,
  clientLoginReducer,
  clientUpdateReducer,
  getBarbersIdSliceReducer,
  internetStatusReducer,
  userTypeReducer,
  barberOrderSliceReducer,
  servicePriceSliceReducer,
  barberRegisterReducer,
  clientRegisterReducer,
} from './features';

const combinedReducer = combineReducers({
  userType: userTypeReducer,
  internetStatus: internetStatusReducer,
  barberLogin: barberLoginReducer,
  clientLogin: clientLoginReducer,
  barberUpdate: barberUpdateReducer,
  clientUpdate: clientUpdateReducer,
  barbersData: barbersDataSliceReducer,
  addServices: addServicesReducer,
  barberGetMe: barberGetMeSliceReducer,
  clientGetMe: clientGetMeSliceReducer,
  barberAddImage: barberAddImagesReducer,
  clientAvatarUpdate: clientAvatarUpdateReducer,
  barbersId: getBarbersIdSliceReducer,
  barberDate: barberDateSliceReducer,
  barberOrders: barberOrderSliceReducer,
  servisePrice: servicePriceSliceReducer,
  barberRegister: barberRegisterReducer,
  clientRegister: clientRegisterReducer,
});

const rootPersistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: [
    'userType',
    'internetStatus',
    'barberLogin',
    'clientLogin',
    'barberUpdate',
    'clientUpdate',
    'barbersData',
    'addServices',
    'barberGetMe',
    'clientGetMe',
    'barberAddImage',
    'clientAvatarUpdate',
    'barbersId',
    'barberDate',
    'barberOrders',
    'servisePrice',
  ],
};

export const rootReducer = persistReducer(rootPersistConfig, combinedReducer);

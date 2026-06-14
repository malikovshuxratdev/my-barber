import { PayloadAction, SerializedError, createSlice } from '@reduxjs/toolkit';
import { RegisterResponse } from '~shared';
import { barberRegister } from './barberRegisterThunk';

interface GetData {
  first_name: string;
  last_name: string;
  phone: string;
}

interface BarberRegisterState {
  getData: GetData;
  loading: boolean;
  isRejected: SerializedError;
}

const initialState: BarberRegisterState = {
  getData: {} as GetData,
  loading: false,
  isRejected: {},
};

export const barberRegisterSlice = createSlice({
  name: 'barberRegister',
  initialState,
  reducers: {
    getNamePhone: (state, action: PayloadAction<GetData>) => {
      state.getData = action.payload;
    },
  },
});

export const { getNamePhone } = barberRegisterSlice.actions;
export const { reducer: barberRegisterReducer } = barberRegisterSlice;

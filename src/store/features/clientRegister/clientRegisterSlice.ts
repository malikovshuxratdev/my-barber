import { PayloadAction, SerializedError, createSlice } from '@reduxjs/toolkit';

interface GetData {
  first_name: string;
  last_name: string;
  phone: string;
}

interface RegisterState {
  getData: GetData;
  loading: boolean;
  isRejected: SerializedError;
}

const initialState: RegisterState = {
  getData: {} as GetData,
  loading: false,
  isRejected: {},
};

export const clientRegisterSlice = createSlice({
  name: 'clientRegister',
  initialState,
  reducers: {
    getNamePhoneClinet: (state, action: PayloadAction<GetData>) => {
      state.getData = action.payload;
    },
  },
});

export const { getNamePhoneClinet } = clientRegisterSlice.actions;
export const { reducer: clientRegisterReducer } = clientRegisterSlice;

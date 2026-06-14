import { createAsyncThunk } from '@reduxjs/toolkit';
import { mockDelay, mockRegisterResponse } from '~mock';
import { RegisterData, RegisterResponse } from '~shared';
import { AppThunkConfig } from '../../types';
import { barberLogin } from '~store/features/barberLogin';

export const barberRegister = createAsyncThunk<
  RegisterResponse,
  RegisterData,
  AppThunkConfig
>(
  'barber/barberRegister',
  async ({ username, password }, thunkAPI) => {
    const { rejectWithValue, dispatch } = thunkAPI;

    try {
      const response = await mockDelay(mockRegisterResponse);

      if (response.token) {
        dispatch(barberLogin({ username, password }));
      }

      return response as RegisterResponse;
    } catch (e: any) {
      return rejectWithValue(e.response?.data || e.message);
    }
  },
);

import { createAsyncThunk } from '@reduxjs/toolkit';
import { mockBarberLoginResponse, mockDelay } from '~mock';
import {
  BarberLoginData,
  BarberLoginDataResponse,
  toast,
  tokenStorage,
} from '~shared';
import { AppThunkConfig } from '../../types';

export const barberLogin = createAsyncThunk<
  BarberLoginDataResponse,
  BarberLoginData,
  AppThunkConfig
>('auth/barberLogin', async ({ password, username }, thunkAPI) => {
  const { rejectWithValue } = thunkAPI;

  try {
    const response = await mockDelay(mockBarberLoginResponse);

    await tokenStorage.setToken(response.data.token);

    if (response) {
      toast.success({ title: 'Kirish muvaffaqiyatli!' });
    }

    // await storage.setLastRefresh(new Date().toISOString());
    // await tokenStorage.setUserCredentials(username, password);

    return response;
  } catch (e: any) {
    alert(`Xato yuz berdi: ${e.message || 'Noaniq xato'}`);

    toast.fail({ title: 'Muvaffaqiyatsiz', text2: e });
    return rejectWithValue(true);
  }
});

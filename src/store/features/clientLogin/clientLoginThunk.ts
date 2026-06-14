import { createAsyncThunk } from '@reduxjs/toolkit';
import { mockClientLoginResponse, mockDelay } from '~mock';
import {
  ClientLoginData,
  ClientLoginDataResponse,
  toast,
  tokenStorage,
} from '~shared';
import { AppThunkConfig } from '../../types';

export const clientLogin = createAsyncThunk<
  ClientLoginDataResponse,
  ClientLoginData,
  AppThunkConfig
>('auth/clientLogin', async ({ password, username }, thunkAPI) => {
  const { rejectWithValue } = thunkAPI;

  try {
    const response = await mockDelay(mockClientLoginResponse);

    await tokenStorage.setToken(response.data.token);

    // await storage.setLastRefresh(new Date().toISOString());
    // await tokenStorage.setUserCredentials(username, password);

    if (response) {
      toast.success({ title: 'Kirish muvaffaqiyatli!' });
    }
    return response;
  } catch (e: any) {
    toast.fail({ title: 'Muvaffaqiyatsiz', text2: e });
    return rejectWithValue(true);
  }
});

import { createAsyncThunk } from '@reduxjs/toolkit';
import { mockAvatarUpdateResponse, mockDelay } from '~mock';
import {
  ClientAvatarUpdateData,
  ClientUpdateAvatarDataResponse,
} from '~shared';
import { AppThunkConfig } from '~store/types';

export const clientAvatarUpdate = createAsyncThunk<
  ClientUpdateAvatarDataResponse,
  ClientAvatarUpdateData,
  AppThunkConfig
>('client/upload-avatar', async (data, thunkAPI) => {
  const { rejectWithValue } = thunkAPI;

  try {
    const response = await mockDelay<ClientUpdateAvatarDataResponse>({
      data: { url: data.avatar || mockAvatarUpdateResponse.data.url },
    });

    return response;
  } catch (e: any) {
    return rejectWithValue(e.response?.data || e.message);
  }
});

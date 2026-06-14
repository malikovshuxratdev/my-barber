import { createAsyncThunk } from '@reduxjs/toolkit';
import { mockAddImageResponse, mockDelay } from '~mock';
import { AddImagesData, AddImagesResponse } from '~shared';
import { AppThunkConfig } from '../../types';

export const barberAddImage = createAsyncThunk<
  AddImagesResponse,
  AddImagesData,
  AppThunkConfig
>('barber/addImage', async (_body, thunkAPI) => {
  const { rejectWithValue } = thunkAPI;

  try {
    const response = await mockDelay(mockAddImageResponse);

    return response as AddImagesResponse;
  } catch (e: any) {
    return rejectWithValue(e.response?.data || e.message);
  }
});

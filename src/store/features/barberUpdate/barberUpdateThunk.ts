import { createAsyncThunk } from '@reduxjs/toolkit';
import { mockBarberUpdateResponse, mockDelay } from '~mock';
import { BarberUpdateData, BarberUpdateDataResponse } from '~shared';
import { AppThunkConfig } from '../../types';

export const barberUpdate = createAsyncThunk<
  BarberUpdateDataResponse,
  BarberUpdateData,
  AppThunkConfig
>(
  'barber/barberUpdate',
  async (
    { first_name, last_name, phone, location, working_hours, birth_date },
    thunkAPI,
  ) => {
    const { rejectWithValue } = thunkAPI;

    try {
      const response = await mockDelay<BarberUpdateDataResponse>({
        data: {
          ...mockBarberUpdateResponse.data,
          first_name,
          last_name,
          phone,
          location,
          working_hours,
          birth_date,
        },
      });

      return response;
    } catch (e: any) {
      return rejectWithValue(e.response?.data || e.message);
    }
  },
);

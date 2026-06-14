import { createAsyncThunk } from '@reduxjs/toolkit';
import { mockAddServiceResponse, mockDelay } from '~mock';
import { AddServiceData, AddServiceResponse, toast } from '~shared';
import { AppThunkConfig } from '../../types';
import { addServicesAction } from './addServiceSlice';
import { barberGetMeData } from '~store/features/barberGetMe';

export const addServices = createAsyncThunk<
  AddServiceResponse,
  AddServiceData[],
  AppThunkConfig
>('barber/addService', async (body, thunkAPI) => {
  const { dispatch, rejectWithValue } = thunkAPI;

  try {
    const response = await mockDelay(mockAddServiceResponse);

    if (response.ok) {
      dispatch(addServicesAction.setServices(body));
    }
    dispatch(barberGetMeData());
    if (response) {
      toast.success({ title: 'Muvaffaqiyatli!' });
    }
    return response as AddServiceResponse;
  } catch (e: any) {
    toast.fail({ title: 'Muvaffaqiyatsiz', text2: e });
    return rejectWithValue(e.response?.data || e.message);
  }
});

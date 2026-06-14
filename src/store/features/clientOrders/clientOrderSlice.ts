import { PayloadAction, SerializedError, createSlice } from '@reduxjs/toolkit';
import { BarberUpdateDataResponse, ClientOrderResponse } from '~shared';
import { clientOrder } from './clientOrderThunk';

interface BarberUpdateState {
  loading: boolean;
  isRejected: SerializedError | null;
  updateResponse: ClientOrderResponse | null;
}

const initialState: BarberUpdateState = {
  updateResponse: null,
  loading: false,
  isRejected: null,
};

export const clientOrderSlice = createSlice({
  name: 'clientOrder',
  initialState,
  reducers: {
    clear: state => {
      state.updateResponse = initialState.updateResponse;
      state.isRejected = initialState.isRejected;
      state.loading = initialState.loading;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(clientOrder.pending, state => {
        state.loading = true;
      })
      .addCase(
        clientOrder.fulfilled,
        (state, { payload }: PayloadAction<ClientOrderResponse>) => {
          state.loading = false;
          state.updateResponse = payload;
        },
      )
      .addCase(clientOrder.rejected, (state, action) => {
        state.loading = false;
        state.isRejected = action.error;
      });
  },
});

export const { actions: clientOrderSliceAction } = clientOrderSlice;
export const { reducer: clientOrderSliceReducer } = clientOrderSlice;

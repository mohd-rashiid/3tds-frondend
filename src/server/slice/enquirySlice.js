// store/bannerSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import { covertToJSON } from 'src/utils/stateToJson';

import { post } from '../http';

export const createEnquiry = createAsyncThunk(
  'review/create',
  async (
    { state, handleClear, handleClose, enqueueSnackbar, setOpenEnquirySuccess },
    { rejectWithValue }
  ) => {
    try {
      const response = await post(`/enquiry/user/new`, state);
      if (response.status === 2000) {
        if (handleClose) {
          handleClose();
        }
        if (handleClear) {
          handleClear();
        }
        if (setOpenEnquirySuccess) {
          setOpenEnquirySuccess(true);
        }
        enqueueSnackbar(`Enquiry created successfully`, {
          variant: 'success',
        });
        return response.data;
      }
      return enqueueSnackbar(response.data.message, {
        variant: 'error',
      });
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Network Error');
    }
  }
);

const enquirySlice = createSlice({
  name: 'enquiry',
  initialState: {
    loading: false,
    error: null,
    enquiry: [],
  },
  reducers: {
    clearReviewState: (state) => {
      state.enquiry = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createEnquiry.pending, (state) => {
        state.loading = true;
      })
      // .addCase(createEnquiry.fulfilled, (state, action) => {
      //   state.loading = false;
      //   state.enquiry = action.payload;
      //   state.error = null;
      // })
      .addCase(createEnquiry.fulfilled, (state, action) => {
        const jsonState = covertToJSON(state)?.enquiry || [];
        const enquiry = jsonState?.enquiry || [];

        state.enquiry = {
          ...state.enquiry,
          enquiry: [action.payload, ...enquiry],
        };
        state.loading = false;
        state.error = null;
      })
      .addCase(createEnquiry.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { clearBannerState } = enquirySlice.actions;

export default enquirySlice.reducer;

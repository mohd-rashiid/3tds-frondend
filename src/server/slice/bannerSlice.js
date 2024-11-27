// store/bannerSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import { post, timeZone } from '../http';

// Thunk to fetch banners
export const fetchBanners = createAsyncThunk(
  'banner/fetchBanners',
  async ({ page, search, limit, state }, { rejectWithValue }) => {
    try {
      const response = await post(
        `/banner/user/module/all?page=${page}&search=${search}&limit=${limit}`,
        state
      );
      if (response.status === 2000) {
        return response.data;
      }
      return rejectWithValue(response.message || 'Something went wrong');
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Network Error');
    }
  }
);

const bannerSlice = createSlice({
  name: 'banner',
  initialState: {
    loading: false,
    error: null,
    banners: [],
    cache: {},
  },
  reducers: {
    clearBannerState: (state) => {
      state.banners = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBanners.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchBanners.fulfilled, (state, action) => {
        const currentDateNormalDate = new Date();
        const currentDate = new Date(currentDateNormalDate.toLocaleString('en-US', { timeZone }));

        state.loading = false;
        state.banners = action.payload;
        state.cache[action.meta.arg.state?.module] = {
          cachedTime: currentDate.toISOString(),
          banners: action.payload?.banners?.filter((item) => item.position === 'MAIN'),
        };
        state.error = null;
      })
      .addCase(fetchBanners.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { clearBannerState } = bannerSlice.actions;

export default bannerSlice.reducer;

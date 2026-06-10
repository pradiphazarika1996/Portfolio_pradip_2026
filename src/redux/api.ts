import { BaseQueryFn, createApi } from '@reduxjs/toolkit/query/react';
import axios from 'axios';

axios.defaults.withCredentials = true;

export type AxiosBaseQueryArgs = {
  url: string;
  method?: string;
  body?: any;
  params?: any;
};

export const axiosBaseQuery =
  ({ baseUrl }: { baseUrl: string }): BaseQueryFn<AxiosBaseQueryArgs> =>
  async ({ url, method = 'GET', body: data, params }) => {
    try {
      const result = await axios({
        url: baseUrl + url,
        method,
        data,
        params,
        withCredentials: true,
      });
      return { data: result.data };
    } catch (err: any) {
      return {
        error: {
          status: err.response?.status,
          data: err.response?.data || err.message,
        },
      };
    }
  };

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: axiosBaseQuery({
    baseUrl: `${process.env.NEXT_PUBLIC_API_BASE_URL}`,
  }),
  tagTypes: [],
  endpoints: () => ({}),
  refetchOnReconnect: true,
});

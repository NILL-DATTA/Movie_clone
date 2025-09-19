import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const mediaApi = createApi({
  reducerPath: "mediaApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://api.tvmaze.com/" }),
  endpoints: (builder) => ({
    getTrending: builder.query<any, void>({
      query: () => "shows",
    }),
    searchMedia: builder.query<any, string>({
      query: (q) => `search/shows?q=${q}`,
    }),
  }),
});

export const { useGetTrendingQuery, useSearchMediaQuery } = mediaApi;

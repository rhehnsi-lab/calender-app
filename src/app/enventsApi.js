import { createApi,fetchBaseQuery } from "@reduxjs/toolkit/query";

export const enventsApi = createApi({
    reducerPath: "enventsApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "https://adi-teacher-api.onrender.com",
    }),
    endpoints: (builder) => ({
        getEnvents: builder.query({
            query: () => "/envents?limit=12",
        }),
       getEnventsById: builder.query({
           query: (id) => "/envents/" + id,
        }),
    }),
    addEvents: builder.mutation({
        query: (events) => ({
            url: "/events",
            method: "POST",
            body: events,
        }),
        invalidatesTags: ["Events"],
    }),
});


export const { useGetEnventsQuery, useGetEnventsByIdQuery, useAddEventsMutation, } = enventsApi;
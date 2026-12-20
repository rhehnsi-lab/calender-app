
import { createApi,fetchBaseQuery } from "@reduxjs/toolkit/query/react";
const API_KEY = "Riki";
export const eventsApi = createApi({
    reducerPath: "eventsApi",
    baseQuery:fetchBaseQuery({
        baseUrl: "https://adi-teacher-api.onrender.com",
        prepareHeaders: (headers) => {
            headers.set("x-api-key", API_KEY);
            return headers;
        },
    }),  
 
    tagTypes: ["Events"],
    endpoints: (builder) => ({

        getEvents: builder.query({
            query: () => "/events?limit=12",
            providesTags:["Events"]
        }),
       getEventsById: builder.query({
           query: (id) => "/events/" + id,
        }),
   
    addEvents: builder.mutation({
        query: (events) => ({
            url: "/events",
            method: "POST",
            body: events,
        }),
        invalidatesTags: ["Events"],
    }),
})
});

export const { useGetEventsQuery, useGetEventsByIdQuery, useAddEventsMutation, } = eventsApi;
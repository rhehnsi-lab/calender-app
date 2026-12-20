import { configureStore } from "@reduxjs/toolkit";
import { eventsApi } from "./enventsApi"

export const store = configureStore({
    reducer: {
        [eventsApi.reducerPath]: eventsApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(eventsApi.middleware),
});
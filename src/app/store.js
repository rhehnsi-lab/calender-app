import { configureStore } from "@reduxjs/toolkit";
import { enventsApi } from "./enventsApi"

export const store = configureStore({
    reducer: {
        [enventsApi.reducerPath]: enventsApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(enventsApi.middleware),
});
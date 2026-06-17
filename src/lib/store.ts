import { configureStore } from "@reduxjs/toolkit";
import { countSlice } from "./features/counterSlice/countSlice";
import { cartSlice } from "./features/cartSlice/cartSlice";
import { pokemonApi } from "@/services/pokeApi";
import { ecommerceApi } from "@/services/ecommerceApi";
import { fakestoreApi } from "@/services/fakestoreApi";

export const makeStore = () => {
    return configureStore({
        reducer: {
            count: countSlice.reducer,
            cart: cartSlice.reducer,
            [pokemonApi.reducerPath]: pokemonApi.reducer,
            [ecommerceApi.reducerPath]: ecommerceApi.reducer,
            [fakestoreApi.reducerPath]: fakestoreApi.reducer,
        },

        middleware: (getDefaultMiddleware) =>
            getDefaultMiddleware()
                .concat(pokemonApi.middleware)
                .concat(ecommerceApi.middleware)
                .concat(fakestoreApi.middleware),
    });
};

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];

import { FakeStoreProduct } from "@/lib/type/product-type";
import { fetchBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";

export type FakeStoreProductFilters = {
    title?: string;
    price?: number;
    price_min?: number;
    price_max?: number;
    categoryId?: number;
    categorySlug?: string;
};

export const fakestoreApi = createApi({
    reducerPath: "fakestoreApi",
    baseQuery: fetchBaseQuery({
        baseUrl: process.env.NEXT_PUBLIC_FAKESTORE_API,
    }),
    endpoints: (build) => ({
        getAllFakeStoreProduct: build.query<
            FakeStoreProduct[],
            FakeStoreProductFilters | void
        >({
            query: (params) => ({
                url: `/products`,
                ...(params ? { params } : {}),
            }),
        }),
        getFakeStoreProductById: build.query<FakeStoreProduct, string | number>({
            query: (id) => `/products/${id}`,
        }),
    }),
});

export const {
    useGetAllFakeStoreProductQuery,
    useGetFakeStoreProductByIdQuery,
} = fakestoreApi;

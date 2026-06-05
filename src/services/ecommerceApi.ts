import { Content } from "@/lib/type/product-type";
import { fetchBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";

export const ecommerceApi = createApi({
    reducerPath: "ecommerceApi",
    baseQuery: fetchBaseQuery({
        baseUrl: process.env.NEXT_PUBLIC_ISHOP_API,
    }),
    endpoints: (build) => ({
        getAllProduct: build.query<Content, void>({
            query: () => `/products`,
        }),
    }),
});

export const { useGetAllProductQuery } = ecommerceApi;

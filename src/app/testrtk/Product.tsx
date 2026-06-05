"use client";

import { useGetAllProductQuery } from "@/services/ecommerceApi";

export default function ProductPage() {
    const { data, isError, isLoading } = useGetAllProductQuery();

    console.log("productsssss: ", data);
    console.log(data?.content[0].name)

    return <div className="text-9xl">Product page</div>;
}

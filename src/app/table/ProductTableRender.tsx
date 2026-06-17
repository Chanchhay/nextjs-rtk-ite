"use client";

import React from "react";
import { useGetAllFakeStoreProductQuery } from "@/services/fakestoreApi";
import { columns } from "./column";
import { DataTable } from "./data-table";
import { FakeStoreProduct } from "@/lib/type/product-type";
import { Input } from "@/components/ui/input";
import type { FakeStoreProductFilters } from "@/services/fakestoreApi";

type ProductFilterValues = {
    title: string;
    price: string;
    price_min: string;
    price_max: string;
    categoryId: string;
    categorySlug: string;
};

const initialFilters: ProductFilterValues = {
    title: "",
    price: "",
    price_min: "",
    price_max: "",
    categoryId: "",
    categorySlug: "",
};

function toNumberFilter(value: string) {
    const parsedValue = Number(value);

    return value.trim() && Number.isFinite(parsedValue)
        ? parsedValue
        : undefined;
}

function getSearchableProductText(product: FakeStoreProduct) {
    return [
        product.id,
        product.title,
        product.slug,
        product.price,
        product.description,
        product.category?.id,
        product.category?.name,
        product.category?.slug,
    ]
        .filter((value) => value !== undefined && value !== null)
        .join(" ")
        .toLowerCase();
}

export default function ProductTableRender() {
    const [filters, setFilters] =
        React.useState<ProductFilterValues>(initialFilters);
    const [search, setSearch] = React.useState("");

    const productFilters = React.useMemo<FakeStoreProductFilters>(() => {
        const title = filters.title.trim();
        const categorySlug = filters.categorySlug.trim();
        const price = toNumberFilter(filters.price);
        const priceMin = toNumberFilter(filters.price_min);
        const priceMax = toNumberFilter(filters.price_max);
        const categoryId = toNumberFilter(filters.categoryId);

        return {
            ...(title ? { title } : {}),
            ...(price !== undefined ? { price } : {}),
            ...(priceMin !== undefined ? { price_min: priceMin } : {}),
            ...(priceMax !== undefined ? { price_max: priceMax } : {}),
            ...(categoryId !== undefined ? { categoryId } : {}),
            ...(categorySlug ? { categorySlug } : {}),
        };
    }, [filters]);

    const updateFilter = (name: keyof ProductFilterValues, value: string) => {
        setFilters((currentFilters) => ({
            ...currentFilters,
            [name]: value,
        }));
    };

    const { data, isLoading, isError } =
        useGetAllFakeStoreProductQuery(productFilters);

    const searchedProducts = React.useMemo(() => {
        const products: FakeStoreProduct[] = data ?? [];
        const searchValue = search.trim().toLowerCase();

        if (!searchValue) {
            return products;
        }

        return products.filter((product) =>
            getSearchableProductText(product).includes(searchValue),
        );
    }, [data, search]);

    const filterControls = (
        <div className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3">
            <label className="space-y-1 text-sm font-medium sm:col-span-2 lg:col-span-3">
                <span>Search all fields</span>
                <Input
                    placeholder="Search id, name, price, category..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                />
            </label>
            <label className="space-y-1 text-sm font-medium">
                <span>Title</span>
                <Input
                    placeholder="Generic"
                    value={filters.title}
                    onChange={(event) =>
                        updateFilter("title", event.target.value)
                    }
                />
            </label>
            <label className="space-y-1 text-sm font-medium">
                <span>Price</span>
                <Input
                    type="number"
                    placeholder="100"
                    value={filters.price}
                    onChange={(event) =>
                        updateFilter("price", event.target.value)
                    }
                />
            </label>
            <label className="space-y-1 text-sm font-medium">
                <span>Min price</span>
                <Input
                    type="number"
                    placeholder="900"
                    value={filters.price_min}
                    onChange={(event) =>
                        updateFilter("price_min", event.target.value)
                    }
                />
            </label>
            <label className="space-y-1 text-sm font-medium">
                <span>Max price</span>
                <Input
                    type="number"
                    placeholder="1000"
                    value={filters.price_max}
                    onChange={(event) =>
                        updateFilter("price_max", event.target.value)
                    }
                />
            </label>
            <label className="space-y-1 text-sm font-medium">
                <span>Category ID</span>
                <Input
                    type="number"
                    placeholder="1"
                    value={filters.categoryId}
                    onChange={(event) =>
                        updateFilter("categoryId", event.target.value)
                    }
                />
            </label>
            <label className="space-y-1 text-sm font-medium">
                <span>Category slug</span>
                <Input
                    placeholder="clothes"
                    value={filters.categorySlug}
                    onChange={(event) =>
                        updateFilter("categorySlug", event.target.value)
                    }
                />
            </label>
        </div>
    );

    if (isLoading) {
        return (
            <div className="rounded-md border p-6 text-center text-sm text-muted-foreground">
                Loading products...
            </div>
        );
    }

    if (isError) {
        return (
            <div className="rounded-md border border-destructive/40 p-6 text-center text-sm text-destructive">
                Failed to load products.
            </div>
        );
    }

    return (
        <div>
            <DataTable
                columns={columns}
                data={searchedProducts}
                getRowHref={(product) => `/table/${product.id}`}
                filters={filterControls}
            />
        </div>
    );
}

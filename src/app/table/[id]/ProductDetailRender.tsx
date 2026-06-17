"use client";

import Image from "next/image";
import { useGetFakeStoreProductByIdQuery } from "@/services/fakestoreApi";

type ProductDetailRenderProps = {
    id: string;
};

export default function ProductDetailRender({ id }: ProductDetailRenderProps) {
    const {
        data: product,
        isLoading,
        isError,
    } = useGetFakeStoreProductByIdQuery(id);

    if (isLoading) {
        return (
            <div className="rounded-md border p-6 text-sm text-muted-foreground">
                Loading product details...
            </div>
        );
    }

    if (isError || !product) {
        return (
            <div className="rounded-md border border-destructive/40 p-6 text-sm text-destructive">
                Failed to load product details.
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                    Product #{product.id}
                </p>
                <h1 className="text-2xl font-semibold leading-tight">
                    {product.title}
                </h1>
                <p className="text-xl font-medium">
                    ${product.price.toFixed(2)}
                </p>
            </div>

            <div className="grid gap-3 text-sm sm:grid-cols-2">
                <DetailItem label="Slug" value={product.slug} />
                <DetailItem
                    label="Description"
                    value={product.description ?? "No description"}
                />
                <DetailItem label="Category" value={product.category.name} />
                <DetailItem
                    label="Category ID"
                    value={String(product.category.id)}
                />
                <DetailItem
                    label="Category Slug"
                    value={product.category.slug}
                />
                <DetailItem
                    label="Category Image"
                    value={product.category.image}
                />
                <DetailItem
                    label="Created At"
                    value={formatOptionalDate(product.creationAt)}
                />
                <DetailItem
                    label="Updated At"
                    value={formatOptionalDate(product.updatedAt)}
                />
            </div>

            <section className="space-y-3">
                <h2 className="text-base font-semibold">Images</h2>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {product.images.map((image, index) => (
                        <div
                            key={`${image}-${index}`}
                            className="overflow-hidden rounded-md border bg-muted"
                        >
                            <Image
                                src={image}
                                alt={`${product.title} image ${index + 1}`}
                                width={240}
                                height={240}
                                className="aspect-square w-full object-cover"
                            />
                        </div>
                    ))}
                </div>
            </section>

            <section className="space-y-3">
                <h2 className="text-base font-semibold">Raw Information</h2>
                <pre className="max-h-64 overflow-auto rounded-md border bg-muted p-3 text-xs">
                    {JSON.stringify(product, null, 2)}
                </pre>
            </section>
        </div>
    );
}

function DetailItem({ label, value }: { label: string; value: string }) {
    return (
        <div className="rounded-md border p-3">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="mt-1 break-words font-medium">{value}</dd>
        </div>
    );
}

function formatOptionalDate(value: string | undefined) {
    return value ? new Date(value).toLocaleString() : "Unknown";
}

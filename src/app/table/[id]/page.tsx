import ProductDetailRender from "./ProductDetailRender";

type ProductDetailPageProps = {
    params: Promise<{
        id: string;
    }>;
};

export default async function ProductDetail({ params }: ProductDetailPageProps) {
    const { id } = await params;

    return (
        <main className="mx-auto w-full max-w-4xl px-4 py-8">
            <ProductDetailRender id={id} />
        </main>
    );
}

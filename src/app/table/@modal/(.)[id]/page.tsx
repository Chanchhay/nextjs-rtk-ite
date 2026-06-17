import ProductDetailRender from "@/app/table/[id]/ProductDetailRender";
import ProductDetailModal from "@/app/table/ProductDetailModal";

type ProductDetailModalPageProps = {
    params: Promise<{
        id: string;
    }>;
};

export default async function ProductDetailModalPage({
    params,
}: ProductDetailModalPageProps) {
    const { id } = await params;

    return (
        <ProductDetailModal>
            <ProductDetailRender id={id} />
        </ProductDetailModal>
    );
}

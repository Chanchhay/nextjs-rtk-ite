import { CardComponent } from "@/components/CardProductComponent";
import { CartItem } from "@/lib/features/cartSlice/cartSlice";

export default function ProductPage() {
    const items: CartItem[] = [
        {
            id: 1,
            name: "Premium Product 1",
            image: "https://i.guim.co.uk/img/media/f3216171dc1e8a86250e77d73255711ebcb8ea88/0_647_2768_2214/master/2768.jpg?width=465&dpr=1&s=none&crop=5%3A4",
            price: 9999,
            quantity: 100,
        }
    ];

    return (
        <div className="container mx-auto p-6">
            {/* Responsive Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {items.map((item) => (
                    <div key={item.id}>
                        <CardComponent props={item} />
                    </div>
                ))}
            </div>
        </div>
    );
}

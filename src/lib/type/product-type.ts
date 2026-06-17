export type Content = {
    content: Product[];
};

export type Product = {
    name: string;
};

export type FakeStoreProduct = {
    id: number;
    title: string;
    slug: string;
    price: number;
    description?: string;
    category: Category;
    images: string[];
    creationAt?: string;
    updatedAt?: string;
}

type Category = {
    id: number;
    name: string;
    image: string;
    slug: string;
    creationAt?: string;
    updatedAt?: string;
}

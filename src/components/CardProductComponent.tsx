"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardFooter } from "@/components/ui/card";
import { addToCart, CartItem } from "@/lib/features/cartSlice/cartSlice";
import Image from "next/image";
import { useDispatch } from "react-redux";
import { ShoppingCart } from "lucide-react";

export function CardComponent({ props }: { props: CartItem }) {
    const dispatch = useDispatch();

    return (
        <Card className="group relative mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-border/50 bg-background shadow-sm transition-all duration-300 hover:shadow-xl">
            {/* Image Container with Hover Zoom */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                <Image
                    fill
                    src={props.image}
                    alt={props.name}
                    className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />

                {/* Floating Glassmorphism Price Badge */}
                <div className="absolute right-3 top-3 z-10">
                    <Badge className="bg-background/80 px-3 py-1 text-sm font-bold text-foreground shadow-sm backdrop-blur-md hover:bg-background/90">
                        ${props.price.toLocaleString()}
                    </Badge>
                </div>
            </div>

            {/* Card Content */}
            <div className="p-5">
                <h3 className="line-clamp-1 text-lg font-bold tracking-tight text-foreground capitalize">
                    {props.name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                    In Stock: {props.quantity}
                </p>
            </div>

            {/* Card Footer */}
            <CardFooter className="p-5 pt-0">
                <Button
                    onClick={() => dispatch(addToCart(props))}
                    className="w-full gap-2 font-semibold transition-all active:scale-95"
                >
                    <ShoppingCart className="h-4 w-4" />
                    Add To Cart
                </Button>
            </CardFooter>
        </Card>
    );
}

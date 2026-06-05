"use client";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { addToCart, removeFromCart } from "@/lib/features/cartSlice/cartSlice";
import { useAppSelector } from "@/lib/hooks";
import { Minus, Plus, ShoppingBag, ArrowRight } from "lucide-react";
import Image from "next/image";
import React from "react";
import { useDispatch } from "react-redux";

export default function CartDetailComponent() {
    const { items, totalQuantity, totalAmount } = useAppSelector(
        (state) => state.cart,
    );
    const dispatch = useDispatch();

    // Filter out items with 0 quantity just in case
    const activeItems = items.filter((item) => item.quantity > 0);

    return (
        <div className="mx-auto max-w-6xl p-4 md:p-8">
            <h1 className="mb-8 text-3xl font-extrabold tracking-tight text-foreground">
                Shopping Cart
            </h1>

            {activeItems.length === 0 ? (
                // Empty State
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed py-24 bg-muted/30">
                    <div className="mb-4 rounded-full bg-muted p-4">
                        <ShoppingBag className="h-10 w-10 text-muted-foreground" />
                    </div>
                    <h2 className="text-xl font-semibold">
                        Your cart is empty
                    </h2>
                    <p className="mt-2 text-muted-foreground mb-6">
                        Looks like you haven&apos;t added anything yet.
                    </p>
                    <Button>Continue Shopping</Button>
                </div>
            ) : (
                // Two-Column Layout
                <div className="lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-12">
                    {/* Left Column: Cart Items */}
                    <div className="lg:col-span-7 xl:col-span-8">
                        <ul className="space-y-6">
                            {activeItems.map((item) => (
                                <li
                                    key={item.id}
                                    className="flex flex-col sm:flex-row items-start sm:items-center gap-6 rounded-2xl border bg-card p-4 shadow-sm transition-shadow hover:shadow-md"
                                >
                                    {/* Product Image */}
                                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-muted">
                                        <Image
                                            fill
                                            src={item.image}
                                            alt={item.name}
                                            className="object-cover"
                                            sizes="96px"
                                        />
                                    </div>

                                    {/* Product Info */}
                                    <div className="flex flex-1 flex-col justify-between">
                                        <div className="flex justify-between">
                                            <div>
                                                <h3 className="font-semibold text-lg capitalize text-card-foreground">
                                                    {item.name}
                                                </h3>
                                                <p className="mt-1 text-sm text-muted-foreground">
                                                    ${item.price.toFixed(2)}{" "}
                                                    each
                                                </p>
                                            </div>
                                            <p className="font-bold text-lg">
                                                $
                                                {(
                                                    item.price * item.quantity
                                                ).toFixed(2)}
                                            </p>
                                        </div>

                                        {/* Quantity Controls */}
                                        <div className="mt-4 flex items-center gap-2">
                                            <div className="flex items-center rounded-lg border bg-background">
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8 rounded-none rounded-l-lg hover:bg-muted"
                                                    onClick={() =>
                                                        dispatch(
                                                            removeFromCart(
                                                                item,
                                                            ),
                                                        )
                                                    }
                                                >
                                                    <Minus className="h-4 w-4" />
                                                </Button>
                                                <span className="flex w-10 items-center justify-center text-sm font-medium">
                                                    {item.quantity}
                                                </span>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8 rounded-none rounded-r-lg hover:bg-muted"
                                                    onClick={() =>
                                                        dispatch(
                                                            addToCart(item),
                                                        )
                                                    }
                                                >
                                                    <Plus className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Right Column: Order Summary */}
                    <div className="mt-8 lg:col-span-5 xl:col-span-4 lg:mt-0 sticky top-8">
                        <Card className="rounded-2xl shadow-md border-border/60 bg-card">
                            <CardHeader className="bg-muted/30 pb-4">
                                <CardTitle className="text-xl">
                                    Order Summary
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="pt-6">
                                <dl className="space-y-4 text-sm text-muted-foreground">
                                    <div className="flex items-center justify-between">
                                        <dt>
                                            Subtotal ({totalQuantity} items)
                                        </dt>
                                        <dd className="font-medium text-foreground">
                                            ${totalAmount.toFixed(2)}
                                        </dd>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <dt>Shipping estimate</dt>
                                        <dd className="font-medium text-foreground">
                                            Calculated at checkout
                                        </dd>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <dt>Tax estimate</dt>
                                        <dd className="font-medium text-foreground">
                                            Calculated at checkout
                                        </dd>
                                    </div>
                                    <Separator className="my-4" />
                                    <div className="flex items-center justify-between text-base font-bold text-foreground">
                                        <dt>Order Total</dt>
                                        <dd>${totalAmount.toFixed(2)}</dd>
                                    </div>
                                </dl>
                            </CardContent>
                            <CardFooter>
                                <Button className="w-full h-12 text-base gap-2 group">
                                    Checkout Now
                                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </Button>
                            </CardFooter>
                        </Card>
                    </div>
                </div>
            )}
        </div>
    );
}

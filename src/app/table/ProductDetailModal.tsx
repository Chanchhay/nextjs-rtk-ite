"use client";

import { useRouter } from "next/navigation";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";

export default function ProductDetailModal({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();

    return (
        <Sheet
            open
            onOpenChange={(open) => {
                if (!open) {
                    router.back();
                }
            }}
        >
            <SheetContent className="w-full overflow-y-auto sm:max-w-2xl">
                <SheetHeader>
                    <SheetTitle>Product details</SheetTitle>
                    <SheetDescription>
                        Complete information for the selected product.
                    </SheetDescription>
                </SheetHeader>
                <div className="px-6 pb-6">{children}</div>
            </SheetContent>
        </Sheet>
    );
}

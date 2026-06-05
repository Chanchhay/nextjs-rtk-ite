"use client";
import { useAppSelector } from "@/lib/hooks";

export default function ShowCount() {
    const value = useAppSelector((value) => value.count.value);
    return (
        <div>
            <h1>ShowCount</h1>
            <span>{value}</span>
        </div>
    );
}

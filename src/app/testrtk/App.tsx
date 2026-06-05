"use client";

import { useGetAllProductQuery } from "@/services/ecommerceApi";
import { useGetPokemonByNameQuery } from "@/services/pokeApi";

export default function AppRtk() {
    const { data, error, isLoading } = useGetPokemonByNameQuery("bulbasaur");

    console.log(data)

    return <>
    <h1 className="text-8xl">hello ?</h1></>;
}

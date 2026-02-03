import { IPokemonData } from "@/src/interfaces/pokemon";
import { pokemonLocalData } from "@/src/data/pokemon_rows";
import Carousel from "../../../src/components/Carousel";

interface IProps {
	params: Promise<{
		name: string;
	}>;
}

async function getPokemonData(): Promise<{ data: IPokemonData[] }> {
	const res = await fetch(`${process.env.DOMAIN_ORIGIN}/api/pokemon`);

	if (!res.ok) {
		throw new Error("Failed to request pokemon list");
	}

	return res.json();
}

export default async function Pokemon({ params }: IProps) {

  const { name } = await params;

  const pokemon = pokemonLocalData;

	return <Carousel pokemon={pokemon} activeName={name}/>;
}

import { IPokemonData } from "../src/interfaces/pokemon";
import { pokemonLocalData } from "../src/data/pokemon_rows";

import PokemonList from "../src/components/PokemonList";
import styles from "./page.module.scss";

async function getPokemonData(): Promise<{ data: IPokemonData[] }> {
	const res = await fetch(`${process.env.DOMAIN_ORIGIN}/api/pokemon`);

	if (!res.ok) {
		throw new Error("Failed to request pokemon list");
	}

	return res.json();
}

export default async function Home() {
	// const pokemon = await getPokemonData();

	return (
		<main className={styles.main}>
			<PokemonList pokemon={pokemonLocalData} />
		</main>
	);
}

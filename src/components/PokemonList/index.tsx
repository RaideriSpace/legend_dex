"use client";

import { motion } from "framer-motion";
import { legendFont } from "../../fonts";
import { IPokemonData } from "../../interfaces/pokemon";
import PokemonPicture from "../PokemonPicture";

import styles from "./pokemonList.module.scss";
import Link from "next/link";

interface IProps {
	readonly pokemon: IPokemonData[];
}

export default function PokemonList({ pokemon }: IProps) {
	return (
		<>
			<motion.h1
				className={`${legendFont.className} ${styles.title}`}
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ duration: 2, delay: 2 }}>
				Lendas
			</motion.h1>
			<motion.section className={styles.pokemon} initial={{ opacity: 0, y: -125 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 2 }}>
				{pokemon.map((poke) => (
					<motion.div
						key={poke.id}
						className={`${styles.imageContainer} ${styles[poke.name]}`}
						whileHover={{ scale: 1.5, zIndex: 10 }}
						transition={{ duration: 0.4 }}
						whileTap={{ scale: 0.8 }}>
						<Link href={`/pokemon/${poke.name}`}>
							<PokemonPicture pokemon={poke} />
						</Link>
					</motion.div>
				))}
			</motion.section>
		</>
	);
}

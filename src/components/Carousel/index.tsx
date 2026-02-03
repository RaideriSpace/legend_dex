"use client";

import React, { useEffect, useMemo, useState } from "react";
import { IPokemonData } from "../../interfaces/pokemon";
import { AnimatePresence, motion } from "framer-motion";

import PokemonDetails from "../PokemonDetails";
import PokemonPicture from "../PokemonPicture";
import styles from "./carousel.module.scss";

enum enPosition {
	FRONT = 0,
	MIDDLE = 1,
	BACK = 2,
}

interface IProps {
	readonly pokemon: IPokemonData[];
	readonly activeName: string;
}

export default function Carousel({ pokemon, activeName }: IProps) {
	const [visibleItems, setVisibleItems] = useState<IPokemonData[] | null>(null);
	const [activeIndex, setActiveIndex] = useState<number>(pokemon.findIndex((poke) => poke.name === activeName) - 1);
	const [startInteractionPosition, setStartInteractionPosition] = useState<number>(0);

	const transitionAudio = useMemo(() => new Audio("/songs/transition.mp3"), []);

	const pokemonCry: Record<string, HTMLAudioElement> = useMemo(
		() => ({
			arceus: new Audio("/songs/arceus.mp3"),
			dialga: new Audio("/songs/dialga.mp3"),
			palkia: new Audio("/songs/palkia.mp3"),
			rayquaza: new Audio("/songs/rayquaza.mp3"),
			kyogre: new Audio("/songs/kyogre.mp3"),
			groudon: new Audio("/songs/groudon.mp3"),
			mew: new Audio("/songs/mew.mp3"),
		}),
		[],
	);

	useEffect(() => {
		const idInArrayScope = ((activeIndex % pokemon.length) + pokemon.length) % pokemon.length;

		const visibleItems = [...pokemon, ...pokemon].slice(idInArrayScope, idInArrayScope + 3);

		setVisibleItems(visibleItems);
	}, [pokemon, activeIndex]);

	useEffect(() => {
		const htmlEl = document.querySelector("html");

		if (!htmlEl || !visibleItems) return;

		const currentPokemonName = visibleItems[enPosition.MIDDLE].name;
		htmlEl.style.backgroundImage = `url("/pokemon/${currentPokemonName}-background.png")`;
		htmlEl.classList.add("hero-page");

		return () => {
			htmlEl.classList.remove("hero-page");
		};
	}, [visibleItems]);

	useEffect(() => {
		if (!visibleItems) return;

		transitionAudio.play();

		const cryAudio = pokemonCry[visibleItems[enPosition.MIDDLE].name];

		if (!cryAudio) return;

		cryAudio.volume = 0.3;
		cryAudio.play();
	}, [visibleItems, transitionAudio, pokemonCry]);

	const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
		setStartInteractionPosition(e.clientX);
	};

	const handleDragEnd = (e: React.DragEvent<HTMLDivElement>) => {
		if (!startInteractionPosition) return null;

		handleChangePosition(e.clientX);
	};

	const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
		setStartInteractionPosition(e.touches[0].clientX);
	};

	const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
		if (!startInteractionPosition) return null;

		handleChangePosition(e.changedTouches[0].clientX);
	};

	const handleChangePosition = (clientX: number) => {
		const endInteractionPosition = clientX;
		const diffPosition = endInteractionPosition - startInteractionPosition;

		const newPosition = diffPosition > 0 ? -1 : 1;

		handleChangeActiveIndex(newPosition);
	};

	const handleChangeActiveIndex = (newDirection: number) => {
		setActiveIndex((prevActiveIndex) => prevActiveIndex + newDirection);
	};

	if (!visibleItems) {
		return null;
	}

	return (
		<div className={styles.container}>
			<div className={styles.carousel}>
				<section
					aria-label="Carrossel de Pokemon"
					className={styles.wrapper}
					onDragStart={handleDragStart}
					onDragEnd={handleDragEnd}
					onTouchStart={handleTouchStart}
					onTouchEnd={handleTouchEnd}>
					<AnimatePresence mode="popLayout">
						{visibleItems.map((item, position) => (
							<motion.div
								key={item.id}
								className={styles.pokemon}
								initial={{ x: -1500, scale: 0.75 }}
								animate={{ x: 0, ...getItemStyles(position) }}
								exit={{ x: 0, opacity: 0, scale: 1, left: "-20%" }}
								transition={{ duration: 0.8 }}>
								<PokemonPicture pokemon={item} />
							</motion.div>
						))}
					</AnimatePresence>
				</section>
			</div>
			<motion.div className={styles.details} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 2 }}>
				<PokemonDetails data={visibleItems[enPosition.MIDDLE]} />
			</motion.div>
		</div>
	);
}

const getItemStyles = (position: enPosition) => {
	switch (position) {
		case enPosition.FRONT:
			return {
				zIndex: 3,
				filter: "blur(10px)",
				scale: 1.2,
			};

		case enPosition.MIDDLE:
			return {
				zIndex: 2,
				left: 300,
				scale: 0.8,
				top: "-10%",
			};

		case enPosition.BACK:
			return {
				zIndex: 1,
				filter: "blur(10px)",
				scale: 0.6,
				left: 160,
				top: "-20%",
				opacity: 0.8,
			};

		default:
			return;
	}
};

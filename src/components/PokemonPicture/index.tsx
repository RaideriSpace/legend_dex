import { IPokemonData } from "../../interfaces/pokemon";

import Image, { StaticImageData } from "next/image";

import ArceusImg from "@public/pokemon/arceus.png";
import DialgaImg from "@public/pokemon/dialga.png";
import PalkiaImg from "@public/pokemon/palkia.png";
import RayquazaImg from "@public/pokemon/rayquaza.png";
import KyogreImg from "@public/pokemon/kyogre.png";
import GroudonImg from "@public/pokemon/groudon.png";
import MewImg from "@public/pokemon/mew.png";

const pokemonImage: Record<string, StaticImageData> = {
	arceus: ArceusImg,
	dialga: DialgaImg,
	palkia: PalkiaImg,
	rayquaza: RayquazaImg,
	kyogre: KyogreImg,
	groudon: GroudonImg,
	mew: MewImg,
};

interface IProps {
	readonly pokemon: IPokemonData;
}

export default function PokemonPicture({ pokemon }: IProps) {
	return <Image src={pokemonImage[pokemon.name]} alt={`${pokemon.name}`} priority />;
}

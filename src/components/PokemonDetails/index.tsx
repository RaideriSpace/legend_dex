import Image from "next/image";
import { legendFont } from "../../fonts";
import { IPokemonData } from "../../interfaces/pokemon";

import styles from "./pokemonDetails.module.scss";
import { Quicksand } from "next/font/google"


const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["400", "600", "700"]
})

interface IProps {
  data: IPokemonData;
}

export default function PokemonDetails({ data }: IProps){
  const { name, types, details, weight, height } = data;

  return (
		<div className={quicksand.className}>
			<h1 className={` ${legendFont.className}  ${styles.title}`}>
				{name} - {types.type1}
			</h1>
      <p> Altura: {height.toFixed(2)} m</p>
      <p> Peso: {weight.toFixed(2)} kg</p>
			<div className={styles.details}>
				<h2 className={styles.subtitle}> Informações </h2>
				<table className={styles.table}>
					<tbody>
						<tr>
							<td className={styles.label}> Habilidade: </td>
							<td> {details.abillitys.ability1} </td>
						</tr>
						<tr>
							<td className={styles.label}> Ataque: </td>
							<td> {details.attack} </td>
						</tr>
						<tr>
							<td className={styles.label}> Ataque Especial: </td>
							<td> {details.spattack} </td>
						</tr>
						<tr>
							<td className={styles.label}> Defesa: </td>
							<td> {details.defense} </td>
						</tr>
						<tr>
							<td className={styles.label}> Defesa Especial: </td>
							<td> {details.spdefense} </td>
						</tr>
						<tr>
							<td className={styles.label}> Velocidade: </td>
							<td> {details.speed} </td>
						</tr>
					</tbody>
				</table>
			</div>
      <div className={styles.details}>
        <h2 className={styles.subtitle}>Jogo Principal</h2>
        <Image src={`/pokemon/${name}-game.png`} alt={`Jogo principal do ${name}`} width={80} height={80}/>
      </div>
		</div>
	);   
}
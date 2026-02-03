import { IPokemonData } from "../interfaces/pokemon";

export const pokemonLocalData: IPokemonData[] = [
	{
		id: "da8c4f6f-64b2-4b65-9dff-c97d5d90f7c4",
		name: "rayquaza",
		types: { type1: "Dragon", type2: "Flying" },
		height: 70,
		weight: 2065,
		details: { hp: 105, speed: 95, attack: 150, defense: 90, spattack: 150, spdefense: 90, abillitys: { ability1: "air-lock" } },
	},

	{
		id: "81669e7a-5e38-4dab-a4d1-afbe0e056841",
		name: "kyogre",
		types: { type1: "Water" },
		height: 45,
		weight: 3520,
		details: { hp: 100, speed: 90, attack: 100, defense: 90, spattack: 150, spdefense: 140, abillitys: { ability1: "drizzle" } },
	},

	{
		id: "c36b1a1f-5c21-41d5-ab03-7413b51c0d60",
		name: "dialga",
		types: { type1: "Steel", type2: "Dragon" },
		height: 54,
		weight: 6830,
		details: {
			hp: 100,
			speed: 90,
			attack: 120,
			defense: 120,
			spattack: 150,
			spdefense: 100,
			abillitys: { ability1: "pressure", abilityh: "telepathy" },
		},
	},

	{
		id: "fb0893c9-0209-4646-a520-522185304cdf",
		name: "arceus",
		types: { type1: "normal" },
		height: 32,
		weight: 3200,
		details: { hp: 120, speed: 120, attack: 120, defense: 120, spattack: 120, abillitys: { ability1: "multitype" }, spdefense: 120 },
	},

	{
		id: "555ff096-9776-40dc-aeaa-223ac57c675c",
		name: "palkia",
		types: { type1: "Water", type2: "Dragon" },
		height: 42,
		weight: 3360,
		details: {
			hp: 90,
			speed: 100,
			attack: 120,
			defense: 100,
			spattack: 150,
			spdefense: 120,
			abillitys: { ability1: "pressure", abilityh: "telepathy" },
		},
	},

	{
		id: "ebd57374-1b7d-4ef7-be60-0408992b00ef",
		name: "groudon",
		types: { type1: "Ground" },
		height: 35,
		weight: 9500,
		details: { hp: 100, speed: 90, attack: 150, defense: 140, spattack: 100, spdefense: 90, abillitys: { ability1: "drought" } },
	},

	{
		id: "58aac6a4-f520-4c10-af13-94d805f1724e",
		name: "mew",
		types: { type1: "psychic" },
		height: 4,
		weight: 40,
		details: { hp: 100, speed: 100, attack: 100, defense: 100, spattack: 100, spdefense: 100, abillitys: { ability1: "synchronize" } },
	},
];

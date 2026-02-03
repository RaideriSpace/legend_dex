export interface IPokemonData {
	id: string;
	name: string;
	types: {
		type1: string;
		type2?: string | undefined;
	};

	height: number;
	weight: number;

	details: {
		hp: number;
		speed: number;
		attack: number;
		defense: number;
		spattack: number;
		spdefense: number;
		abillitys: {
			ability1: string;
			ability2?: string | undefined;
			abilityh?: string | undefined;
		};
	};
}

import type { Metadata } from "next";

import "./globals.scss"

import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
	title: "Legendary Pokedex",
	description: "Criando um carrossel parallax do Pokémon com React, Next.Js e Framer",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="pt-BR">
			<body>
				<header>
					<Image src="/icons/menu.svg" alt="Opções de menu" width={36} height={25} />
					<Link href="/">
						<Image src="/pokemon-logo.svg" alt="Pokémon" width={260} height={70} />
					</Link>
					<Image src="/icons/user.svg" alt="Usuário" width={36} height={36} />
				</header>
				{children}
			</body>
		</html>
	);
}

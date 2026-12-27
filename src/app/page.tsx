import Image from "next/image";
import { Bird, Logotype } from "@/components/brand/logo";
import { SiteFooter } from "@/components/brand/site-footer";
import { Hero } from "@/components/home/hero";

export default function Home() {
	return (
		<main>
			<Hero />

			<section className="bg-background px-6 py-24 text-primary lg:px-10 lg:py-40">
				<p className="tw-display max-w-[14em] text-balance text-[clamp(2.4rem,7.4vw,8rem)]">
					Espacio colaborativo de diseño y producción de proyectos en madera.
				</p>
			</section>

			{/* Mosaico de madera y azul (fase de diseño, pág. 20). */}
			<section
				aria-hidden="true"
				className="grid grid-cols-2 bg-primary text-primary-foreground"
			>
				<Tile image="/images/madera-veta.webp">
					<Logotype variant="inline" className="h-auto w-[74%]" />
				</Tile>
				<Tile>
					<Bird className="h-[48%] w-auto" />
				</Tile>
				<Tile>
					<Logotype variant="inline" className="h-auto w-[74%]" />
				</Tile>
				<Tile image="/images/madera-anillos.webp">
					<Bird className="h-[48%] w-auto" />
				</Tile>
			</section>

			<SiteFooter />
		</main>
	);
}

function Tile({
	image,
	children,
}: {
	image?: string;
	children: React.ReactNode;
}) {
	return (
		<div className="relative aspect-square overflow-hidden lg:aspect-[3/2]">
			{image && (
				<Image src={image} alt="" fill sizes="50vw" className="object-cover" />
			)}
			<div className="absolute inset-0 flex items-center justify-center">
				{children}
			</div>
		</div>
	);
}

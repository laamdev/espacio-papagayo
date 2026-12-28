import type { Metadata } from "next";
import Image from "next/image";
import { Bird, Logotype } from "@/components/brand/logo";
import { SiteFooter } from "@/components/brand/site-footer";
import { Hero } from "@/components/home/hero";
import { businessJsonLd, site } from "@/lib/site";

export const metadata: Metadata = {
	title: { absolute: site.title },
	alternates: { canonical: "/" },
};

export default function Home() {
	return (
		<main>
			<script
				type="application/ld+json"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD structured data must be serialized into a script tag
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(businessJsonLd).replace(/</g, "\\u003c"),
				}}
			/>
			<Hero />

			<section className="bg-background px-6 py-24 text-primary lg:px-10 lg:py-40">
				<h2 className="tw-display max-w-[14em] text-balance text-[clamp(2.4rem,7.4vw,8rem)]">
					Espacio colaborativo de diseño y producción de proyectos en madera.
				</h2>
			</section>

			{/* Azul y madera, del mosaico de la fase de diseño (pág. 20). */}
			<section
				aria-hidden="true"
				className="grid bg-primary sm:grid-cols-2 text-primary-foreground"
			>
				<Tile>
					<Logotype variant="inline" className="h-auto w-[82%] sm:w-[74%]" />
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
		<div className="relative aspect-[5/3] overflow-hidden sm:aspect-square lg:aspect-[3/2]">
			{image && (
				<Image
					src={image}
					alt=""
					fill
					sizes="(min-width: 640px) 50vw, 100vw"
					className="object-cover"
				/>
			)}
			<div className="absolute inset-0 flex items-center justify-center">
				{children}
			</div>
		</div>
	);
}

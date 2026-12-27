import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/brand/site-footer";

// Estructura provisional. El texto definitivo lo aportan Espacio Papagayo y su
// asesoría; hasta entonces la página no se indexa.

export const metadata: Metadata = {
	title: "Condiciones de la campaña",
	robots: { index: false, follow: false },
};

const sections = [
	"Qué estás comprando",
	"Plazos de entrega",
	"Envíos y recogida en el taller",
	"Si no se alcanza el objetivo",
	"Desistimiento y devoluciones",
	"Facturas",
	"Datos personales",
	"Contacto",
];

export default function TermsPage() {
	return (
		<main className="flex min-h-[100dvh] flex-col">
			<header className="flex flex-col gap-14 rounded-b-[2.5rem] bg-primary p-6 pb-12 text-primary-foreground lg:gap-24 lg:rounded-b-[4rem] lg:p-10 lg:pb-16">
				<Link
					href="/crowdfunding"
					className="tw-meta w-fit underline-offset-4 hover:underline"
				>
					← Volver a la campaña
				</Link>
				<h1 className="tw-display max-w-[9em] text-[clamp(2.6rem,8vw,8rem)]">
					Condiciones de la campaña
				</h1>
			</header>
			<div className="flex-1 px-6 py-16 lg:px-10 lg:py-24">
				{sections.map((title, index) => (
					<section
						key={title}
						className="grid gap-3 border-t-2 border-primary py-6 lg:grid-cols-[6rem_1fr_1fr] lg:py-8"
					>
						<span className="tw-meta text-primary">
							{String(index + 1).padStart(2, "0")}
						</span>
						<h2 className="text-2xl font-extrabold leading-tight text-primary">
							{title}
						</h2>
						<p className="font-semibold">
							Texto pendiente de Espacio Papagayo y su asesoría.
						</p>
					</section>
				))}
			</div>
			<SiteFooter />
		</main>
	);
}
